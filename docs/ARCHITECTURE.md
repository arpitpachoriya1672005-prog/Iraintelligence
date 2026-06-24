# Architecture: Cross-App Intelligence & Home Screen Widget System

This document outlines the high-level architecture of the Ira Intelligence system.

## High-Level Architecture

The system follows Clean Architecture principles, ensuring separation of concerns across Domain, Data, Presentation, and Infrastructure layers.

```mermaid
graph TD
    subgraph UI/Presentation Layer
        A[React Native App]
        B[Android Widgets - Jetpack Glance]
        C[iOS Widgets - WidgetKit]
    end

    subgraph React Native Hooks
        D[useWidget]
        E[useContextualSuggestions]
        F[useCrossAppData]
        G[usePermissions]
    end

    subgraph Domain Layer
        H[Suggestion Engine]
        I[Rules Core]
        J[Use Cases]
        K[Entities & Interfaces]
    end

    subgraph Data Layer
        L[Repositories]
        M[Cache Manager]
    end

    subgraph Native Modules / Infrastructure
        N[Calendar Module]
        O[Installed Apps Module]
        P[Health Data Module]
        Q[Contacts Module]
        R[Music History Module]
        S[App Usage Module]
    end

    subgraph OS APIs
        T[Android OS]
        U[iOS OS]
    end

    A <--> D & E & F & G
    B -.-> L
    C -.-> L
    
    D & E & F & G --> H & J
    
    H --> I
    H --> J
    
    J --> L
    K -.-> J & L & H
    
    L --> M
    L <--> N & O & P & Q & R & S
    
    N & O & P & Q & R & S <--> T & U
```

## Technology Stack
- **Framework**: React Native 0.73+
- **Language**: TypeScript (RN), Kotlin (Android), Swift 5 (iOS)
- **State Management**: React Query / Context API (or Redux Toolkit if needed)
- **Local Storage**: AsyncStorage / SQLite
- **Widget Tech**: Jetpack Glance (Android), WidgetKit (iOS)
- **Architecture**: Clean Architecture (Domain -> Data <- Presentation)

## Core Components
1. **Suggestion Engine**: Pure TypeScript engine executing scoring rules against aggregated cross-app data.
2. **Native Modules**: Bridged Kotlin/Swift code to access secured OS-level data (Health, Calendar, Media).
3. **Widget Providers**: Native code responsible for periodic UI updates and rendering without main app instantiation.
4. **Permissions UX**: Integrated flow ensuring user consent and graceful degradation when permissions are denied.
