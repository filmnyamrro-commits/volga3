import Peer, { DataConnection } from 'peerjs';
import {
  ChatMessage,
  LobbyPeerInfo,
  PeerAction,
  PlayerColorKey,
  PlayerId,
  ScienceClassId,
  SyncedGameState,
} from '../types/game';

const ROOM_CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const PEER_PREFIX = 'volga-ssc-';
const CLIENT_SLOTS: PlayerId[] = ['p2', 'p3', 'p4', 'p5'];
const PLAYER_COLOR_BY_ID: Record<PlayerId, PlayerColorKey> = {
  p1: 'purple',
  p2: 'cyan',
  p3: 'pink',
  p4: 'amber',
  p5: 'sky',
};
const MAX_CHAT_HISTORY = 60;

export function generateRoomCode(): string {
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += ROOM_CODE_CHARS[Math.floor(Math.random() * ROOM_CODE_CHARS.length)];
  }
  return code;
}

type ClientToHostPacket =
  | { type: 'JOIN_REQUEST'; name: string; skinId: string }
  | { type: 'UPDATE_SKIN'; skinId: string }
  | { type: 'CHAT_SEND'; text: string }
  | { type: 'ACTION'; action: PeerAction };

type HostToClientPacket =
  | {
      type: 'JOIN_ACCEPTED';
      playerId: PlayerId;
      roomCode: string;
      lobbyPeers: LobbyPeerInfo[];
      scienceClass: ScienceClassId;
      chatHistory: ChatMessage[];
    }
  | { type: 'JOIN_REJECTED'; reason: string }
  | {
      type: 'LOBBY_UPDATE';
      lobbyPeers: LobbyPeerInfo[];
      scienceClass: ScienceClassId;
    }
  | { type: 'CHAT_MESSAGE'; message: ChatMessage }
  | { type: 'START_GAME'; state: SyncedGameState }
  | { type: 'SYNC_STATE'; state: SyncedGameState }
  | { type: 'HOST_CLOSED'; reason: string };

export interface HostRoomCallbacks {
  onRoomOpen: (roomCode: string, peers: LobbyPeerInfo[]) => void;
  onLobbyChange: (peers: LobbyPeerInfo[]) => void;
  onPeerAction: (action: PeerAction) => void;
  onChatMessage: (message: ChatMessage) => void;
  onPeerDisconnectInGame: (playerId: PlayerId, playerName: string) => void;
  onError: (message: string) => void;
}

export interface HostRoomSession {
  roomCode: string;
  getPeers: () => LobbyPeerInfo[];
  updateHostProfile: (name: string, skinId: string) => void;
  updateLobbyClass: (scienceClass: ScienceClassId) => void;
  sendChat: (text: string) => void;
  startGame: (initialState: SyncedGameState) => void;
  broadcastState: (state: SyncedGameState) => void;
  destroy: () => void;
}

export function createHostRoom(
  hostName: string,
  hostSkinId: string,
  initialClass: ScienceClassId,
  callbacks: HostRoomCallbacks
): HostRoomSession {
  let destroyed = false;
  let started = false;
  let currentClass = initialClass;
  let retries = 0;

  let roomCode = generateRoomCode();
  const connections = new Map<string, DataConnection>();
  let chatHistory: ChatMessage[] = [];
  let chatSeq = 0;
  let lobbyPeers: LobbyPeerInfo[] = [
    {
      peerId: 'host',
      playerId: 'p1',
      name: hostName.trim() || 'Player 1',
      skinId: hostSkinId,
      isHost: true,
    },
  ];

  let peer: Peer | null = null;

  const sendToAll = (packet: HostToClientPacket) => {
    connections.forEach((conn) => {
      if (conn.open) {
        try {
          conn.send(packet);
        } catch {
          // Ignore transient send errors on closing channels
        }
      }
    });
  };

  const emitChat = (senderId: PlayerId, senderName: string, textRaw: string, isSystem = false) => {
    const cleanText = textRaw.trim().slice(0, 160);
    if (!cleanText) return;
    chatSeq += 1;
    const msg: ChatMessage = {
      id: `${Date.now()}-${chatSeq}`,
      senderId,
      senderName,
      senderColorKey: PLAYER_COLOR_BY_ID[senderId] ?? 'purple',
      text: cleanText,
      timestamp: Date.now(),
      isSystem,
    };
    chatHistory = [...chatHistory, msg].slice(-MAX_CHAT_HISTORY);
    callbacks.onChatMessage(msg);
    sendToAll({ type: 'CHAT_MESSAGE', message: msg });
  };

  const broadcastLobby = () => {
    callbacks.onLobbyChange([...lobbyPeers]);
    sendToAll({
      type: 'LOBBY_UPDATE',
      lobbyPeers: [...lobbyPeers],
      scienceClass: currentClass,
    });
  };

  const nextAvailableSlot = (): PlayerId | null => {
    const taken = new Set(lobbyPeers.map((p) => p.playerId));
    return CLIENT_SLOTS.find((slot) => !taken.has(slot)) ?? null;
  };

  const attachPeerHandlers = (activePeer: Peer, activeCode: string) => {
    activePeer.on('open', () => {
      if (destroyed) return;
      roomCode = activeCode;
      callbacks.onRoomOpen(activeCode, [...lobbyPeers]);
    });

    activePeer.on('connection', (conn) => {
      if (destroyed) {
        conn.close();
        return;
      }

      conn.on('data', (raw) => {
        if (destroyed) return;
        const packet = raw as ClientToHostPacket;
        if (!packet || typeof packet !== 'object') return;

        if (packet.type === 'JOIN_REQUEST') {
          if (started) {
            conn.send({
              type: 'JOIN_REJECTED',
              reason: 'This game already started! Wait for the next match.',
            } satisfies HostToClientPacket);
            window.setTimeout(() => conn.close(), 250);
            return;
          }

          const slot = nextAvailableSlot();
          if (!slot) {
            conn.send({
              type: 'JOIN_REJECTED',
              reason: 'Room is full (maximum 5 players).',
            } satisfies HostToClientPacket);
            window.setTimeout(() => conn.close(), 250);
            return;
          }

          const cleanName =
            packet.name.trim().slice(0, 16) || `Player ${lobbyPeers.length + 1}`;
          const newPeer: LobbyPeerInfo = {
            peerId: conn.peer,
            playerId: slot,
            name: cleanName,
            skinId: packet.skinId || 'lab_classic',
            isHost: false,
          };

          connections.set(conn.peer, conn);
          lobbyPeers = [...lobbyPeers, newPeer];

          conn.send({
            type: 'JOIN_ACCEPTED',
            playerId: slot,
            roomCode,
            lobbyPeers: [...lobbyPeers],
            scienceClass: currentClass,
            chatHistory: [...chatHistory],
          } satisfies HostToClientPacket);

          broadcastLobby();
          emitChat(slot, cleanName, `${cleanName} joined the room!`, true);
          return;
        }

        if (packet.type === 'UPDATE_SKIN') {
          lobbyPeers = lobbyPeers.map((p) =>
            p.peerId === conn.peer ? { ...p, skinId: packet.skinId } : p
          );
          broadcastLobby();
          return;
        }

        if (packet.type === 'CHAT_SEND') {
          const sender = lobbyPeers.find((p) => p.peerId === conn.peer);
          if (!sender || typeof packet.text !== 'string') return;
          emitChat(sender.playerId, sender.name, packet.text, false);
          return;
        }

        if (packet.type === 'ACTION' && packet.action) {
          const sender = lobbyPeers.find((p) => p.peerId === conn.peer);
          if (!sender || sender.playerId !== packet.action.fromPlayerId) {
            return;
          }
          callbacks.onPeerAction(packet.action);
        }
      });

      const handleDisconnect = () => {
        connections.delete(conn.peer);
        const departed = lobbyPeers.find((p) => p.peerId === conn.peer);
        if (!departed) return;
        lobbyPeers = lobbyPeers.filter((p) => p.peerId !== conn.peer);
        emitChat(departed.playerId, departed.name, `${departed.name} left the room.`, true);
        if (started) {
          callbacks.onPeerDisconnectInGame(departed.playerId, departed.name);
        } else {
          broadcastLobby();
        }
      };

      conn.on('close', handleDisconnect);
      conn.on('error', handleDisconnect);
    });

    activePeer.on('error', (err) => {
      if (destroyed) return;
      const errType = (err as { type?: string })?.type;
      if (errType === 'unavailable-id' && retries < 3) {
        retries += 1;
        activePeer.destroy();
        const freshCode = generateRoomCode();
        roomCode = freshCode;
        peer = new Peer(`${PEER_PREFIX}${freshCode}`, { debug: 0 });
        attachPeerHandlers(peer, freshCode);
        return;
      }
      callbacks.onError(
        err instanceof Error
          ? err.message
          : 'Could not open nearby multiplayer room. Check internet connection.'
      );
    });
  };

  peer = new Peer(`${PEER_PREFIX}${roomCode}`, { debug: 0 });
  attachPeerHandlers(peer, roomCode);

  return {
    get roomCode() {
      return roomCode;
    },
    getPeers: () => [...lobbyPeers],
    updateHostProfile: (name: string, skinId: string) => {
      lobbyPeers = lobbyPeers.map((p) =>
        p.isHost
          ? { ...p, name: name.trim().slice(0, 16) || 'Player 1', skinId }
          : p
      );
      if (!started) broadcastLobby();
    },
    updateLobbyClass: (scienceClass: ScienceClassId) => {
      currentClass = scienceClass;
      if (!started) broadcastLobby();
    },
    sendChat: (text: string) => {
      if (destroyed) return;
      const hostPeer = lobbyPeers.find((p) => p.isHost);
      emitChat('p1', hostPeer?.name ?? 'Player 1', text, false);
    },
    startGame: (initialState: SyncedGameState) => {
      started = true;
      sendToAll({ type: 'START_GAME', state: initialState });
    },
    broadcastState: (state: SyncedGameState) => {
      sendToAll({ type: 'SYNC_STATE', state });
    },
    destroy: () => {
      if (destroyed) return;
      destroyed = true;
      sendToAll({
        type: 'HOST_CLOSED',
        reason: 'Host ended the multiplayer room.',
      });
      connections.forEach((conn) => {
        try {
          conn.close();
        } catch {
          // ignore
        }
      });
      connections.clear();
      try {
        peer?.destroy();
      } catch {
        // ignore
      }
    },
  };
}

export interface JoinRoomCallbacks {
  onJoined: (
    playerId: PlayerId,
    roomCode: string,
    peers: LobbyPeerInfo[],
    scienceClass: ScienceClassId,
    chatHistory: ChatMessage[]
  ) => void;
  onLobbyUpdate: (peers: LobbyPeerInfo[], scienceClass: ScienceClassId) => void;
  onChatMessage: (message: ChatMessage) => void;
  onStartGame: (state: SyncedGameState) => void;
  onSyncState: (state: SyncedGameState) => void;
  onError: (message: string) => void;
  onClosed: (reason: string) => void;
}

export interface JoinRoomSession {
  sendAction: (action: PeerAction) => void;
  sendChat: (text: string) => void;
  updateSkin: (skinId: string) => void;
  destroy: () => void;
}

export function joinHostRoom(
  roomCodeRaw: string,
  playerName: string,
  playerSkinId: string,
  callbacks: JoinRoomCallbacks
): JoinRoomSession {
  const cleanCode = roomCodeRaw.trim().toUpperCase();
  let destroyed = false;
  let accepted = false;
  let conn: DataConnection | null = null;

  const peer = new Peer({ debug: 0 });

  const connectTimeout = window.setTimeout(() => {
    if (!accepted && !destroyed) {
      callbacks.onError(
        `Timed out finding Room "${cleanCode}". Double-check the 4-letter code on the Host computer.`
      );
      cleanup();
    }
  }, 12000);

  const cleanup = () => {
    if (destroyed) return;
    destroyed = true;
    window.clearTimeout(connectTimeout);
    try {
      conn?.close();
    } catch {
      // ignore
    }
    try {
      peer.destroy();
    } catch {
      // ignore
    }
  };

  peer.on('open', () => {
    if (destroyed) return;
    conn = peer.connect(`${PEER_PREFIX}${cleanCode}`, { reliable: true });

    conn.on('open', () => {
      if (destroyed || !conn) return;
      conn.send({
        type: 'JOIN_REQUEST',
        name: playerName.trim().slice(0, 16) || 'Player',
        skinId: playerSkinId,
      } satisfies ClientToHostPacket);
    });

    conn.on('data', (raw) => {
      if (destroyed) return;
      const packet = raw as HostToClientPacket;
      if (!packet || typeof packet !== 'object') return;

      if (packet.type === 'JOIN_ACCEPTED') {
        accepted = true;
        window.clearTimeout(connectTimeout);
        callbacks.onJoined(
          packet.playerId,
          packet.roomCode,
          packet.lobbyPeers,
          packet.scienceClass,
          Array.isArray(packet.chatHistory) ? packet.chatHistory : []
        );
        return;
      }

      if (packet.type === 'JOIN_REJECTED') {
        window.clearTimeout(connectTimeout);
        callbacks.onError(packet.reason);
        cleanup();
        return;
      }

      if (packet.type === 'LOBBY_UPDATE') {
        callbacks.onLobbyUpdate(packet.lobbyPeers, packet.scienceClass);
        return;
      }

      if (packet.type === 'CHAT_MESSAGE') {
        callbacks.onChatMessage(packet.message);
        return;
      }

      if (packet.type === 'START_GAME') {
        callbacks.onStartGame(packet.state);
        return;
      }

      if (packet.type === 'SYNC_STATE') {
        callbacks.onSyncState(packet.state);
        return;
      }

      if (packet.type === 'HOST_CLOSED') {
        callbacks.onClosed(packet.reason);
        cleanup();
      }
    });

    conn.on('close', () => {
      if (destroyed) return;
      if (accepted) {
        callbacks.onClosed('Lost connection to the Host computer.');
      } else {
        callbacks.onError(`Could not connect to Room "${cleanCode}".`);
      }
      cleanup();
    });

    conn.on('error', () => {
      if (destroyed) return;
      callbacks.onError(`Connection error with Room "${cleanCode}".`);
      cleanup();
    });
  });

  peer.on('error', (err) => {
    if (destroyed) return;
    window.clearTimeout(connectTimeout);
    const errType = (err as { type?: string })?.type;
    if (errType === 'peer-unavailable') {
      callbacks.onError(
        `Room "${cleanCode}" not found! Ask the Host to click Create Room first.`
      );
    } else {
      callbacks.onError(
        err instanceof Error ? err.message : 'Unable to connect to nearby multiplayer.'
      );
    }
    cleanup();
  });

  return {
    sendAction: (action: PeerAction) => {
      if (conn && conn.open && !destroyed) {
        conn.send({ type: 'ACTION', action } satisfies ClientToHostPacket);
      }
    },
    sendChat: (text: string) => {
      const cleanText = text.trim().slice(0, 160);
      if (conn && conn.open && !destroyed && cleanText) {
        conn.send({ type: 'CHAT_SEND', text: cleanText } satisfies ClientToHostPacket);
      }
    },
    updateSkin: (skinId: string) => {
      if (conn && conn.open && !destroyed) {
        conn.send({ type: 'UPDATE_SKIN', skinId } satisfies ClientToHostPacket);
      }
    },
    destroy: cleanup,
  };
}
