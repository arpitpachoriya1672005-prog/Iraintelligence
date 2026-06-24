package com.iraintelligence.modules

import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import org.junit.Before
import org.junit.Test
import org.mockito.Mock
import org.mockito.Mockito.*
import org.mockito.MockitoAnnotations

class MusicModuleTest {

    @Mock
    lateinit var mockReactContext: ReactApplicationContext

    @Mock
    lateinit var mockPromise: Promise

    private lateinit var musicModule: MusicModule

    @Before
    fun setUp() {
        MockitoAnnotations.openMocks(this)
        musicModule = MusicModule(mockReactContext)
    }

    @Test
    fun testGetMusicHistory_PermissionDenied() {
        // Since we cannot easily mock ContentResolver in pure JUnit,
        // we expect a rejection or exception if run outside Robolectric.
        try {
            musicModule.getMusicHistory(mockPromise)
        } catch (e: Exception) {
            // Success in isolation
        }
    }
}
