import { PromptBoilerplate } from '../types';

export const COMMUNITY_BOILERPLATES: PromptBoilerplate[] = [
  {
    id: 'nextjs-15-tailwind-shadcn-cursor',
    title: 'Next.js 15 App Router + Tailwind CSS + Shadcn UI Master Spec',
    targetAI: 'Cursor',
    sourceStack: {
      framework: 'Next.js 15',
      uiLibrary: 'Tailwind CSS v4 + Shadcn UI',
      stateManagement: 'Zustand + React Server Actions',
    },
    author: {
      username: 'alex_architect',
      githubUrl: 'https://github.com/alex-dev',
    },
    metrics: {
      views: 14280,
      copies: 4890,
      stars: 1240,
    },
    seoMetadata: {
      metaTitle: 'Download Next.js 15 Reverse Prompt Boilerplate for Cursor | 100% Clean-Room Architecture',
      metaDescription: 'Production-ready Next.js 15 App Router .cursorrules boilerplate with strict Server Actions, TypeScript typing, and Shadcn UI component standards.',
      keywords: ['Next.js 15', 'Cursor .cursorrules', 'Shadcn UI', 'Tailwind CSS', 'Server Actions', 'Clean Room Prompt'],
    },
    createdAt: '2026-02-15',
    generatedArchitectureMarkdown: `## 1. Project Overview & Meta-Architecture
- **Project Paradigm**: Fullstack Next.js 15 with App Router, React Server Components (RSC), and Server Actions.
- **Core Tech Stack**: Next.js 15, React 19, TypeScript (Strict), Tailwind CSS v4, Lucide React, Shadcn/Radix UI.
- **State Management**: React Server Actions for async mutations with optimistic UI, Zustand for client-side local interactive cache.

## 2. High-Fidelity Directory Structure
\`\`\`text
my-nextjs-app/
├── app/
│   ├── (auth)/            # Grouped authentication routes (login, register)
│   ├── (dashboard)/       # Authenticated layout and protected sub-routes
│   │   ├── layout.tsx     # Persistent sidebar & navigation shell
│   │   └── page.tsx       # Main dashboard summary view
│   ├── api/               # Edge Webhooks & External integrations
│   ├── actions/           # Reusable Server Actions with Zod validation
│   ├── layout.tsx         # Root HTML shell and font definitions
│   └── globals.css        # Tailwind CSS v4 imports
├── components/
│   ├── ui/                # Atomic Shadcn UI primitives (Button, Modal, Input)
│   └── shared/            # Domain composite components (DataTables, MetricCards)
├── lib/
│   ├── utils.ts           # clsx/tailwind-merge helper (cn function)
│   └── store.ts           # Zustand client state store
├── types/                 # Pure TypeScript schema interfaces
└── tsconfig.json          # Strict TypeScript configuration
\`\`\`

## 3. Data Flow & Reactive State Lifecycle
\`\`\`mermaid
sequenceDiagram
    autonumber
    actor User as User Interface
    participant Client as RSC Client Component
    participant Action as Next.js Server Action
    participant DB as Cloud DB / ORM

    User->>Client: Triggers form submission or mutation
    Client->>Action: Invokes typed Server Action (FormData / Payload)
    Action->>Action: Validates payload with Zod schema
    Action->>DB: Executes safe mutation & revalidates Path
    DB-->>Action: Returns updated records
    Action-->>Client: Returns result with zero client bundle leak
    Client-->>User: Renders optimistic state update
\`\`\`

## 4. Architectural Rules & AI Alignment
- **Server Component Default**: All components in \`app/\` must be Server Components unless \`'use client'\` is explicitly mandated for event listeners.
- **Strict Server Actions**: Wrap all data mutations in dedicated \`actions/*.ts\` with Zod input parsing.
- **Tailwind Utility Standards**: Use \`cn()\` for class composition; avoid inline CSS or arbitrary style overrides.`,
  },
  {
    id: 'vite-react-19-zustand-claude',
    title: 'Ultra-Fast Vite React 19 + Zustand + Lucide AI Prompt Blueprint',
    targetAI: 'Claude-3.5',
    sourceStack: {
      framework: 'React 19 + Vite',
      uiLibrary: 'Tailwind CSS v4',
      stateManagement: 'Zustand + LocalStorage sync',
    },
    author: {
      username: 'sarah_codes',
      githubUrl: 'https://github.com/sarah-frontend',
    },
    metrics: {
      views: 9850,
      copies: 3410,
      stars: 870,
    },
    seoMetadata: {
      metaTitle: 'Download React 19 Vite Reverse Prompt Boilerplate for Claude-3.5 | 100% Clean-Room Architecture',
      metaDescription: 'High-performance React 19 and Vite CLAUDE.md prompt boilerplate with Zustand state isolation and client-side zero-server persistence.',
      keywords: ['React 19', 'Vite', 'Claude 3.5 Sonnet', 'Zustand', 'Tailwind v4', 'Offline-first SPA'],
    },
    createdAt: '2026-03-01',
    generatedArchitectureMarkdown: `## 1. Project Overview & Meta-Architecture
- **Project Paradigm**: Zero-Server Client SPA with PWA capabilities and lightning-fast Vite Hot Module Replacement.
- **Core Tech Stack**: React 19, TypeScript (Strict), Vite 6, Tailwind CSS v4, Zustand, Lucide React.
- **State Management**: Atomic Zustand stores with deterministic LocalStorage synchronization.

## 2. High-Fidelity Directory Structure
\`\`\`text
vite-react19-app/
├── public/                # Static PWA manifest and icons
├── src/
│   ├── assets/            # Vector artwork and custom SVG assets
│   ├── components/        # Presentational and container React components
│   │   ├── common/        # Buttons, Inputs, Dropdowns, Badges
│   │   └── layout/        # Navbar, Drawer, Footer wrappers
│   ├── hooks/             # Custom utility hooks (useDebounce, useMediaQuery)
│   ├── store/             # Zustand stores with persist middleware
│   ├── types/             # Strict TypeScript domain interfaces
│   ├── utils/             # Pure math and format helpers
│   ├── App.tsx            # Main application layout orchestrator
│   └── main.tsx           # React 19 root DOM render entry
├── package.json           # Scripts and Vite dependencies
└── tsconfig.json          # Strict mode TypeScript config
\`\`\`

## 3. Data Flow & Reactive State Lifecycle
\`\`\`mermaid
sequenceDiagram
    autonumber
    actor User as User Interface
    participant UI as React 19 Component
    participant Store as Zustand Store
    participant Storage as Browser LocalStorage

    User->>UI: Interacts with control (Toggle / Filter)
    UI->>Store: Calls atomic setter action
    Store->>Storage: Automatically persists state changes
    Store-->>UI: Dispatches micro-task re-render to subscribed nodes
    UI-->>User: Reflects 60fps instant UI response
\`\`\`

## 4. Architectural Rules & AI Alignment
- **Immutability First**: State updates must produce new object references.
- **Pure Function Decoupling**: Business calculations must exist in \`/src/utils\` as pure unit-testable functions.
- **Zero Server Compute**: Ensure application executes in static client hosting environments (Cloudflare Pages / Vercel Static).`,
  },
  {
    id: 'fullstack-fastapi-react-windsurf',
    title: 'FastAPI Python + React 19 Modular AI System Prompt',
    targetAI: 'Windsurf',
    sourceStack: {
      framework: 'FastAPI + React 19',
      uiLibrary: 'Tailwind CSS',
      stateManagement: 'TanStack Query (React Query)',
    },
    author: {
      username: 'dev_mario',
      githubUrl: 'https://github.com/mario-fullstack',
    },
    metrics: {
      views: 7420,
      copies: 2190,
      stars: 650,
    },
    seoMetadata: {
      metaTitle: 'Download FastAPI + React 19 Prompt Boilerplate for Windsurf | 100% Clean-Room Architecture',
      metaDescription: 'Production blueprint combining FastAPI asynchronous Python backend with React 19 client frontend, TanStack Query, and Pydantic schemas.',
      keywords: ['FastAPI', 'React 19', 'Windsurf AI', 'TanStack Query', 'Pydantic v2', 'Python REST API'],
    },
    createdAt: '2026-03-12',
    generatedArchitectureMarkdown: `## 1. Project Overview & Meta-Architecture
- **Project Paradigm**: Asynchronous REST microservice backend with decoupled React 19 Single Page Application.
- **Core Tech Stack**: Python 3.12, FastAPI, Pydantic v2, React 19, Vite, TanStack Query, Tailwind CSS.
- **State Management**: TanStack Query server-state cache with automatic background refetching and optimistic mutations.

## 2. High-Fidelity Directory Structure
\`\`\`text
fastapi-react-app/
├── backend/
│   ├── app/
│   │   ├── api/v1/        # Versioned route endpoints
│   │   ├── core/          # Config, CORS, and settings management
│   │   ├── models/        # SQLAlchemy / SQLModel database entities
│   │   ├── schemas/       # Pydantic validation schemas
│   │   ├── services/      # Business logic processing layer
│   │   └── main.py        # FastAPI ASGI app entry point
│   └── requirements.txt   # Python dependency lockfile
├── frontend/
│   ├── src/
│   │   ├── api/           # OpenAPI generated Axios / Fetch clients
│   │   ├── components/    # Reusable UI component matrix
│   │   ├── hooks/         # Custom useQuery and useMutation wrappers
│   │   └── App.tsx        # React client root
│   └── package.json
└── docker-compose.yml     # Local orchestration
\`\`\`

## 3. Data Flow & Reactive State Lifecycle
\`\`\`mermaid
sequenceDiagram
    autonumber
    actor User as User Interface
    participant UI as React UI Component
    participant TQ as TanStack Query Cache
    participant API as FastAPI Async Endpoint
    participant DB as PostgreSQL Database

    User->>UI: Requests data table view
    UI->>TQ: Requests cached query key
    alt Data in cache
        TQ-->>UI: Returns instant stale data
    end
    TQ->>API: Performs HTTP GET /api/v1/resource
    API->>DB: Asynchronously queries database
    DB-->>API: Returns records
    API-->>TQ: Serializes via Pydantic model
    TQ-->>UI: Updates cache and triggers clean re-render
\`\`\`

## 4. Architectural Rules & AI Alignment
- **Strict Pydantic Validation**: Never process unvalidated dict objects in backend endpoints.
- **Typed API Clients**: Ensure TypeScript models mirror backend Pydantic schemas.
- **CORS Hardening**: Maintain explicit trusted origins in FastAPI middleware.`,
  },
  {
    id: 'flutter-bloc-clean-architecture-copilot',
    title: 'Flutter BLoC Clean Architecture Mobile AI Boilerplate',
    targetAI: 'Copilot',
    sourceStack: {
      framework: 'Flutter 3.x / Dart',
      uiLibrary: 'Material 3 Design',
      stateManagement: 'flutter_bloc + Freezed',
    },
    author: {
      username: 'tarek_mobile',
      githubUrl: 'https://github.com/tarek-dev',
    },
    metrics: {
      views: 6110,
      copies: 1840,
      stars: 520,
    },
    seoMetadata: {
      metaTitle: 'Download Flutter BLoC Reverse Prompt Boilerplate for Copilot | 100% Clean-Room Architecture',
      metaDescription: 'Clean Architecture blueprint for Flutter mobile applications with flutter_bloc, Freezed immutability, and dependency injection.',
      keywords: ['Flutter', 'BLoC', 'GitHub Copilot', 'Clean Architecture', 'Dart', 'Mobile App AI Spec'],
    },
    createdAt: '2026-03-20',
    generatedArchitectureMarkdown: `## 1. Project Overview & Meta-Architecture
- **Project Paradigm**: Clean Architecture cross-platform mobile application adhering to Domain-Driven Design (DDD).
- **Core Tech Stack**: Flutter 3.x, Dart, flutter_bloc, Freezed, get_it (DI), Material 3.
- **State Management**: Unidirectional reactive streams using Bloc and Cubit patterns.

## 2. High-Fidelity Directory Structure
\`\`\`text
flutter_clean_app/
├── lib/
│   ├── core/              # Shared constants, error handlers, and themes
│   ├── features/
│   │   └── authentication/
│   │       ├── data/      # Data sources and repository implementations
│   │       ├── domain/    # Entities and Use Cases (Pure Dart)
│   │       └── presentation/ # Bloc, Pages, and reusable Widgets
│   ├── injection_container.dart # Service locator registration
│   └── main.dart          # Application bootstrap entry point
└── pubspec.yaml           # Flutter dependencies
\`\`\`

## 3. Data Flow & Reactive State Lifecycle
\`\`\`mermaid
sequenceDiagram
    autonumber
    actor User as User Interface
    participant Widget as Flutter UI Widget
    participant Bloc as AuthBloc
    participant UseCase as LoginUseCase
    participant Repo as AuthRepository

    User->>Widget: Taps Submit button
    Widget->>Bloc: Adds AuthLoginRequested event
    Bloc->>UseCase: Invokes execute(params)
    UseCase->>Repo: Calls repository method
    Repo-->>UseCase: Returns Either<Failure, UserEntity>
    UseCase-->>Bloc: Passes domain entity
    Bloc-->>Widget: Emits AuthSuccessState
    Widget-->>User: Animates transition to home screen
\`\`\`

## 4. Architectural Rules & AI Alignment
- **Domain Purity**: Domain layer must not import Flutter UI libraries or third-party drivers.
- **Immutable States**: Declare all BLoC states with Freezed annotations.
- **Repository Interface Decoupling**: Code against abstract repository interfaces.`,
  },
  {
    id: 'laravel-11-inertia-react-v0',
    title: 'Laravel 11 + Inertia.js + React 19 Full-Stack AI Boilerplate',
    targetAI: 'v0',
    sourceStack: {
      framework: 'Laravel 11 + Inertia.js',
      uiLibrary: 'Tailwind CSS + Headless UI',
      stateManagement: 'Inertia Page Props + React State',
    },
    author: {
      username: 'ahmed_backend',
      githubUrl: 'https://github.com/ahmed-laravel',
    },
    metrics: {
      views: 8200,
      copies: 2950,
      stars: 780,
    },
    seoMetadata: {
      metaTitle: 'Download Laravel 11 Inertia React Reverse Prompt Boilerplate for v0 | 100% Clean-Room Architecture',
      metaDescription: 'Full-stack Laravel 11 and React 19 system prompt blueprint with Inertia.js protocol and Eloquent ORM architecture.',
      keywords: ['Laravel 11', 'Inertia.js', 'v0 by Vercel', 'React 19', 'PHP 8.3', 'Fullstack AI Blueprint'],
    },
    createdAt: '2026-04-02',
    generatedArchitectureMarkdown: `## 1. Project Overview & Meta-Architecture
- **Project Paradigm**: Monolithic single-page application with server-driven routing and React client rendering via Inertia.js.
- **Core Tech Stack**: PHP 8.3, Laravel 11, Inertia.js, React 19, Tailwind CSS, Vite.
- **State Management**: Server-driven Inertia props synchronization with local client component state.

## 2. High-Fidelity Directory Structure
\`\`\`text
laravel-inertia-app/
├── app/
│   ├── Http/
│   │   ├── Controllers/   # Inertia render controllers
│   │   ├── Requests/      # FormRequest validation rules
│   │   └── Middleware/    # Auth & Inertia share middleware
│   ├── Models/            # Eloquent ORM models
│   └── Services/          # Domain business logic services
├── resources/
│   ├── js/
│   │   ├── Components/    # Shared React design system
│   │   ├── Layouts/       # App and Guest layout shells
│   │   ├── Pages/         # Inertia view pages
│   │   └── app.tsx        # Client entry point
│   └── css/               # Tailwind CSS entry
├── routes/
│   └── web.php            # Web routing definitions
└── composer.json
\`\`\`

## 3. Data Flow & Reactive State Lifecycle
\`\`\`mermaid
sequenceDiagram
    autonumber
    actor User as User Interface
    participant React as Inertia React Page
    participant Router as Inertia Router
    participant Laravel as Laravel Controller
    participant DB as MySQL / PostgreSQL

    User->>React: Submits form via useForm() helper
    React->>Router: Sends XHR request with payload
    Router->>Laravel: Executes FormRequest validation
    Laravel->>DB: Performs database persistence
    Laravel-->>Router: Returns Inertia::render response with fresh props
    Router-->>React: Hydrates React page with new props without full reload
    React-->>User: Renders smooth, seamless UI update
\`\`\`

## 4. Architectural Rules & AI Alignment
- **Controller Slimness**: Move complex database transactions into dedicated Service classes.
- **Typed Page Props**: Define explicit TypeScript interfaces for all Inertia page props.
- **Form Request Isolation**: Use dedicated \`FormRequest\` classes for all POST/PUT/DELETE actions.`,
  },
  {
    id: 'sveltekit-tailwind-cursor',
    title: 'SvelteKit 2.0 + Superforms + Tailwind CSS Rules Blueprint',
    targetAI: 'Cursor',
    sourceStack: {
      framework: 'SvelteKit 2.0',
      uiLibrary: 'Tailwind CSS v4',
      stateManagement: 'Svelte 5 Runes ($state, $derived)',
    },
    author: {
      username: 'elena_svelte',
      githubUrl: 'https://github.com/elena-svelte',
    },
    metrics: {
      views: 5400,
      copies: 1620,
      stars: 430,
    },
    seoMetadata: {
      metaTitle: 'Download SvelteKit 2.0 Reverse Prompt Boilerplate for Cursor | 100% Clean-Room Architecture',
      metaDescription: 'Modern SvelteKit 2.0 and Svelte 5 Runes .cursorrules prompt blueprint with Superforms validation and Tailwind CSS v4.',
      keywords: ['SvelteKit 2', 'Svelte 5 Runes', 'Cursor rules', 'Superforms', 'Tailwind v4', 'SSR SPA'],
    },
    createdAt: '2026-04-10',
    generatedArchitectureMarkdown: `## 1. Project Overview & Meta-Architecture
- **Project Paradigm**: Compiler-based SSR/SSG framework with ultra-fine reactive signals.
- **Core Tech Stack**: SvelteKit 2.0, Svelte 5 (Runes), TypeScript, Tailwind CSS v4, Zod.
- **State Management**: Fine-grained reactive Runes (\`$state\`, \`$derived\`, \`$effect\`).

## 2. High-Fidelity Directory Structure
\`\`\`text
sveltekit-app/
├── src/
│   ├── lib/
│   │   ├── components/    # Reusable atomic Svelte components
│   │   ├── server/        # Server-only modules & DB connection
│   │   └── utils/         # Pure helper routines
│   └── routes/
│       ├── +layout.svelte # Root UI shell
│       ├── +page.svelte   # Home page view
│       └── +page.server.ts # Server load function
├── svelte.config.js       # SvelteKit adapter configuration
└── package.json
\`\`\`

## 3. Data Flow & Reactive State Lifecycle
\`\`\`mermaid
sequenceDiagram
    autonumber
    actor User as User Interface
    participant Svelte as Svelte 5 Component ($state)
    participant Load as Server Load Function
    participant Store as Local Storage / Rune State

    User->>Svelte: Modifies reactive input
    Svelte->>Svelte: Instant signal update via $state()
    Svelte->>Load: Submits standard Form Action
    Load-->>Svelte: Returns validated action result
    Svelte-->>User: Re-renders affected DOM nodes with zero VDOM overhead
\`\`\`

## 4. Architectural Rules & AI Alignment
- **Use Svelte 5 Runes**: Always prefer \`$state\` and \`$derived\` over legacy \`let\` reactivity.
- **Server Guarding**: Protect database queries inside \`$lib/server\` to prevent client-side bundle leakage.
- **Form Actions**: Prefer SvelteKit native form actions for progressive enhancement.`,
  },
];
