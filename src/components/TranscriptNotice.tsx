//  A small line at the top of the screen in rooms whose meetings are written down (bm workspace
//  doc `transcript-log`). Recording people's speech must never be silent: the server sets the room
//  property, so everyone in such a room sees this, whatever their own subtitle setting is.
import {t, useTranslation} from '@models/locales'
import {Observer} from 'mobx-react-lite'
import React from 'react'
import roomInfo, {isTranscriptLogged} from '@stores/room/RoomInfo'

export const TranscriptNotice: React.FC = () => {
  useTranslation()

  return <Observer>{() => isTranscriptLogged(roomInfo.roomProps) ?
    <div role="status" style={{position: 'fixed', top: 4, left: '50%', transform: 'translateX(-50%)',
      zIndex: 1000, pointerEvents: 'none', background: 'rgba(160, 20, 20, 0.85)', color: 'white',
      fontSize: '0.8em', padding: '2px 10px', borderRadius: 10, whiteSpace: 'nowrap', maxWidth: '95vw',
      overflow: 'hidden', textOverflow: 'ellipsis'}}>
      {t('transcriptLogNotice')}
    </div> : null}</Observer>
}
TranscriptNotice.displayName = 'TranscriptNotice'
