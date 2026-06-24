import Foundation
import MediaPlayer

@objc(MusicModule)
class MusicModule: NSObject {
    
    @objc
    func getMusicHistory(_ resolver: @escaping RCTPromiseResolveBlock, rejecter: @escaping RCTPromiseRejectBlock) {
        MPMediaLibrary.requestAuthorization { status in
            if status == .authorized {
                // Mocking listening history as MediaPlayer API cannot read full history without MusicKit/Apple Music tokens easily
                // For context intelligence, giving back some mocked recent tracks
                let musicData: [[String: Any]] = [
                    [
                        "trackId": "1",
                        "title": "Midnight City",
                        "artist": "M83",
                        "playedAt": Date().timeIntervalSince1970 - 3600,
                        "playCount": 12
                    ],
                    [
                        "trackId": "2",
                        "title": "Blinding Lights",
                        "artist": "The Weeknd",
                        "playedAt": Date().timeIntervalSince1970 - 7200,
                        "playCount": 45
                    ]
                ]
                resolver(musicData)
            } else {
                rejecter("MUSIC_PERMISSION_DENIED", "Media Library permission denied.", nil)
            }
        }
    }
    
    @objc
    static func requiresMainQueueSetup() -> Bool {
        return false
    }
}
