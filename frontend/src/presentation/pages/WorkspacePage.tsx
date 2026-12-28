import { useCallback } from 'react';
import type { Participant } from '@domain/entities/Participant';
import { WorkspaceShell } from '@presentation/components/layout/WorkspaceShell';
import { ChatDrawer } from '@presentation/features/chat/components/ChatDrawer';
import { MessageComposer } from '@presentation/features/chat/components/MessageComposer';
import { useRoomChat } from '@presentation/features/chat/hooks/useRoomChat';
import { ModerationMenu } from '@presentation/features/moderation/components/ModerationMenu';
import { CallStage } from '@presentation/features/workspace/components/CallStage';
import { DirectCallModal } from '@presentation/features/workspace/components/DirectCallModal';
import { IncomingCallBanner } from '@presentation/features/workspace/components/IncomingCallBanner';
import { MediaControlBar } from '@presentation/features/workspace/components/MediaControlBar';
import { RoomSidebar } from '@presentation/features/workspace/components/RoomSidebar';
import { RoomSidebarHeader } from '@presentation/features/workspace/components/RoomSidebarHeader';
import { SidebarUserBar } from '@presentation/features/workspace/components/SidebarUserBar';
import { WorkspaceHeader } from '@presentation/features/workspace/components/WorkspaceHeader';
import { WorkspaceRail } from '@presentation/features/workspace/components/WorkspaceRail';
import { useWorkspaceController } from '@presentation/features/workspace/hooks/useWorkspaceController';
import { workspaceFixtures } from '@presentation/features/workspace/mocks/workspaceFixtures';
import { useTranslation } from '@presentation/hooks/useTranslation';

export function WorkspacePage() {
  const { t } = useTranslation();
  const {
    state,
    moderation,
    directCall,
    participantsByRoom,
    activeParticipants,
    roomLabel,
    activeRoomKind,
    isCallRoom,
    isActiveRoomLocked,
    isSpotlight,
    handleCreateRoom,
    handleSelectDevice,
    handleLeave,
  } = useWorkspaceController();

  const {
    toggleMuteParticipant,
    disableParticipantCamera,
    removeParticipant,
    toggleLockRoom,
  } = moderation;

  const renderModerationControl = useCallback(
    (participant: Participant) => (
      <ModerationMenu
        actor={workspaceFixtures.localUser}
        participant={participant}
        isRoomLocked={isActiveRoomLocked}
        onToggleMute={(target) => toggleMuteParticipant(state.activeRoomId, target)}
        onDisableCamera={(target) => disableParticipantCamera(state.activeRoomId, target)}
        onRemoveParticipant={(target) => removeParticipant(state.activeRoomId, target)}
        onToggleLockRoom={() => toggleLockRoom(state.activeRoomId)}
      />
    ),
    [
      disableParticipantCamera,
      isActiveRoomLocked,
      removeParticipant,
      state.activeRoomId,
      toggleLockRoom,
      toggleMuteParticipant,
    ],
  );

  const chat = useRoomChat(isCallRoom ? state.activeRoomId : null, workspaceFixtures.localUser);

  return (
    <>
      <WorkspaceShell
        rail={<WorkspaceRail />}
        sidebarHeader={<RoomSidebarHeader onCreateRoom={handleCreateRoom} />}
        sidebar={
          <RoomSidebar
            rooms={workspaceFixtures.rooms}
            activeRoomId={state.activeRoomId}
            participantsByRoom={participantsByRoom}
            roomNameKeys={workspaceFixtures.roomNameKeys}
            onSelectRoom={state.selectRoom}
            onStartDirectCall={directCall.startDirectCall}
            onPreviewIncomingCall={directCall.previewIncomingCall}
          />
        }
        sidebarFooter={
          <SidebarUserBar localUser={workspaceFixtures.localUser} isMuted={!state.isMicOn} />
        }
        header={
          <WorkspaceHeader
            roomLabel={roomLabel}
            roomKind={activeRoomKind}
            participantCount={activeParticipants.length}
            isSpotlight={isSpotlight}
            isRoomLocked={isActiveRoomLocked}
          />
        }
        stage={
          <CallStage
            activeRoomId={state.activeRoomId}
            activeRoomKind={activeRoomKind}
            participants={activeParticipants}
            screenShares={state.screenShares}
            localUserId={workspaceFixtures.localUser.id}
            onStartDirectCall={directCall.startDirectCall}
            renderModerationControl={renderModerationControl}
          />
        }
        controlBar={
          isCallRoom ? (
            <MediaControlBar
              isMicOn={state.isMicOn}
              isCameraOn={state.isCameraOn}
              isScreenSharing={state.isScreenSharing}
              canShareScreen={isCallRoom}
              isDrawerOpen={state.isDrawerOpen}
              devices={workspaceFixtures.devices}
              selectedDevices={state.selectedDevices}
              onToggleMic={state.toggleMic}
              onToggleCamera={state.toggleCamera}
              onToggleScreenShare={state.toggleScreenShare}
              onSelectDevice={handleSelectDevice}
              onToggleDrawer={state.toggleDrawer}
              onLeave={handleLeave}
            />
          ) : undefined
        }
        drawerHeader={
          isCallRoom ? (
            <strong className="lc-drawer-title">{t('workspace.drawer.title')}</strong>
          ) : undefined
        }
        drawer={
          isCallRoom ? (
            <ChatDrawer
              key={state.activeRoomId}
              messages={chat.messages}
              pinnedNotes={chat.pinnedNotes}
              currentUserId={workspaceFixtures.localUser.id}
            />
          ) : undefined
        }
        drawerFooter={
          isCallRoom ? (
            <MessageComposer
              key={state.activeRoomId}
              onSend={chat.sendMessage}
              onPin={chat.pinNote}
            />
          ) : undefined
        }
        isDrawerOpen={state.isDrawerOpen}
        onToggleDrawer={isCallRoom ? state.toggleDrawer : undefined}
        isMobileSidebarOpen={state.isMobileSidebarOpen}
        onMobileSidebarOpenChange={state.setMobileSidebarOpen}
      />

      <DirectCallModal
        session={directCall.activeCall}
        isMicOn={directCall.isCallMicOn}
        isCameraOn={directCall.isCallCameraOn}
        elapsedSeconds={directCall.elapsedSeconds}
        onToggleMic={directCall.toggleCallMic}
        onToggleCamera={directCall.toggleCallCamera}
        onSimulateAnswer={directCall.simulateAnswer}
        onEndCall={directCall.endDirectCall}
      />

      <IncomingCallBanner
        session={directCall.incomingCall}
        onAccept={directCall.acceptIncomingCall}
        onDecline={directCall.declineIncomingCall}
      />
    </>
  );
}
