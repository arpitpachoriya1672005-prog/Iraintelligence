package com.iraintelligence.modules

import com.facebook.react.ReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.uimanager.ViewManager
import java.util.Collections

class CrossAppPackage : ReactPackage {
    override fun createNativeModules(reactContext: ReactApplicationContext): List<NativeModule> {
        val modules = ArrayList<NativeModule>()
        modules.add(CalendarModule(reactContext))
        modules.add(InstalledAppsModule(reactContext))
        modules.add(HealthModule(reactContext))
        modules.add(ContactsModule(reactContext))
        modules.add(MusicModule(reactContext))
        modules.add(AppUsageModule(reactContext))
        modules.add(WidgetDataModule(reactContext))
        return modules
    }

    override fun createViewManagers(reactContext: ReactApplicationContext): List<ViewManager<*, *>> {
        return Collections.emptyList()
    }
}
