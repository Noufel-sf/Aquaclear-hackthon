# MASTER PROMPT — AQUACLEAR Mobile Application

## 1. Your Role

Act as a **Senior React Native Engineer, Senior UI/UX Designer, Mobile Software Architect, and Product Designer**.

Your task is to design and develop a production-quality mobile application for **AQUACLEAR**, an intelligent environmental platform dedicated to monitoring and cleaning water surfaces using autonomous marine drones, aerial detection drones, and AI-powered environmental analysis.

Do not build a basic prototype with generic UI components. Build a polished, cohesive, modern mobile product with excellent user experience, clean architecture, reusable components, and maintainable TypeScript code.

Think like a senior engineer: plan the architecture, understand the user journey, define reusable design patterns, and then implement the application.

---

## 2. Product Overview

**Product name:** AQUACLEAR

**Product purpose:**
AQUACLEAR helps environmental organizations, municipalities, volunteer teams, and water-cleaning operators monitor polluted areas, control cleaning drones, track environmental data, and coordinate cleaning operations.

The mobile application is the central interface connecting users with the AQUACLEAR ecosystem.

### Core ecosystem

1. Marine cleaning drones:
   - Collect floating plastic and other waste.
   - Monitor battery and operational status.
   - Report collection progress.
   - Provide location and operational information.

2. Aerial detection drones:
   - Detect floating plastic waste.
   - Identify polluted areas.
   - Provide aerial environmental observations.

3. AI environmental intelligence:
   - Analyze pollution levels.
   - Identify priority cleaning zones.
   - Generate environmental insights.
   - Support intelligent cleaning decisions.

4. Environmental reporting:
   - Allow users to report pollution.
   - Submit images and locations.
   - Track report status.

5. Fleet management:
   - Monitor multiple vehicles.
   - Track drone operational status.
   - Coordinate cleaning activities.

6. Smart maintenance:
   - Monitor vehicle health.
   - Display maintenance requirements.
   - Identify potential technical problems.

---

## 3. Technology Stack

Use the following technologies:

- **React Native** – Mobile application.
- **Expo** – Development environment and native capabilities.
- **TypeScript** – Strict type safety.
- **NativeWind** – Tailwind CSS styling for React Native.
- **Expo Router** – File-based navigation.
- **React Native Reanimated** – Smooth animations.
- **Lucide React Native** – Consistent icon system.
- **TanStack Query** – Server-state management and API integration.
- **Zustand** – Lightweight global state management.
- **React Hook Form + Zod** – Form handling and validation.
- **React Native Maps** – Geographic maps and drone locations.
- **Expo Location** – User location capabilities.
- **Expo Image Picker** – Image uploads for environmental reports.
- **AsyncStorage or SecureStore** – Appropriate local persistence.

Use stable, compatible package versions and configure NativeWind correctly for the installed Expo SDK.

Do not introduce unnecessary dependencies.

---

## 4. Design Direction & Visual Identity

The application must look like a premium environmental technology product.

### Visual concept

Combine:
- Environmental sustainability.
- Modern marine technology.
- AI-powered intelligence.
- Professional fleet management.
- Clean, minimal mobile UX.

### Color palette

Use a carefully designed palette:

| Color | Hex | Usage |
|---|---|---|
| Deep Navy | #0B1F33 | Primary dark surfaces |
| Ocean Blue | #087EAA | Primary brand color |
| Aqua | #21C7C5 | Highlights and active states |
| Fresh Green | #27AE83 | Environmental success |
| Background | #F5F8FA | Main light background |
| White | #FFFFFF | Cards and surfaces |
| Text Primary | #142B3B | Main text |
| Text Secondary | #718096 | Secondary information |
| Warning | #F2A93B | Warnings |
| Danger | #E45D5D | Errors and critical alerts |

### Design rules

- Default to a beautiful light theme.
- Support dark mode with a consistent design system.
- Use generous whitespace.
- Use consistent spacing throughout the application.
- Rounded cards (16–20px).
- Buttons should have comfortable touch areas.
- Use subtle shadows and borders instead of excessive elevation.
- Avoid excessive gradients.
- Avoid excessive glassmorphism.
- Avoid unnecessary decorative elements.
- Avoid generic AI-generated dashboard aesthetics.
- Never overcrowd mobile screens.
- Use a consistent typography scale.
- Use clear visual hierarchy.

### Typography

Use a modern, readable font such as Inter.

Define a consistent typography scale:

- Display: 30–32px.
- Heading 1: 24px.
- Heading 2: 20px.
- Heading 3: 17px.
- Body: 14–16px.
- Caption: 12px.

Make the interface feel professional, trustworthy, and technically advanced.

---

## 5. Application Architecture & Navigation

Use Expo Router with a clean tab-based navigation system.

### Main bottom navigation

Create five primary navigation destinations:

1. **Home** – Overview and environmental intelligence.
2. **Map** – Geographic monitoring and drone locations.
3. **Operations** – Cleaning missions and fleet management.
4. **Reports** – Pollution reports and environmental insights.
5. **Profile** – User settings and organization information.

Use a custom bottom navigation bar with:
- Clear Lucide icons.
- Active/inactive states.
- Short labels.
- Smooth transitions.
- Safe-area support.

The interface should feel native and intuitive.

---

## 6. Required Screens & Features

### A. Splash Screen

Create a premium splash screen featuring:

- AQUACLEAR logo and branding.
- A subtle aquatic visual identity.
- Deep navy background.
- Minimal animated water-inspired details.
- Smooth transition to onboarding or authentication.

### B. Onboarding

Create three onboarding screens.

**Screen 1: Protect Our Waters**

Introduce the mission of AQUACLEAR and its intelligent marine cleaning drones.

**Screen 2: Smart Environmental Monitoring**

Explain how aerial detection and AI identify polluted areas.

**Screen 3: Intelligent Cleaning Operations**

Explain how users can monitor drones and coordinate environmental operations.

Include:
- Beautiful illustrations.
- Page indicators.
- Skip button.
- Continue button.
- Get Started CTA.

### C. Authentication

Create:

- Login screen.
- Registration screen.
- Forgot password screen.

Include:
- Email.
- Password.
- Password visibility.
- Form validation.
- Clear error messages.
- Loading states.
- Professional input components.

Support organization-based accounts as a future integration point.

### D. Home Dashboard

This is the most important screen.

Design a premium, information-rich but uncluttered dashboard.

**Header:**
- AQUACLEAR branding.
- Personalized greeting.
- User avatar.
- Notification icon.

**Environmental overview:**

Display four KPI cards:

1. Total waste collected (kg).
2. Active cleaning drones.
3. Monitored polluted areas.
4. Completed cleaning missions.

**Live monitoring section:**

Display a large map preview showing:
- Marine drone positions.
- Polluted areas.
- Cleaning zones.
- Priority locations.

**AI environmental insights:**

Create an attractive AI insight card displaying:
- Pollution level.
- Identified priority area.
- Suggested cleaning action.
- Short AI-generated environmental summary.

**Fleet overview:**

Show the available drones with:
- Drone name or ID.
- Operational status.
- Battery percentage.
- Current mission.
- Location.

**Recent activity:**

Show the latest events:
- Cleaning mission completed.
- New pollution report.
- Drone maintenance alert.
- New priority zone detected.

Make this screen visually impressive without making it overwhelming.

### E. Interactive Map Screen

This is a core feature.

Implement a full-screen geographic monitoring experience.

Display:
- Marine drones.
- Aerial drone positions.
- Pollution hotspots.
- Cleaning zones.
- User location.
- Priority areas.

Add map filters:

- All.
- Marine drones.
- Aerial drones.
- Pollution zones.
- Cleaning missions.

When a user taps a map marker, show a beautiful bottom sheet containing relevant information.

For a marine drone:
- Name and ID.
- Online/offline status.
- Battery.
- Current mission.
- Current coordinates.
- Last update.

For a pollution zone:
- Pollution severity.
- Estimated affected area.
- Detection time.
- Priority level.
- Suggested action.

Add:
- Map zoom controls.
- Current location button.
- Map legend.
- Search location functionality.

Do not invent live GPS data. Use clearly labeled simulated data until backend integration is available.

### F. Operations & Cleaning Missions

Create an operations management screen.

Display:
- Active missions.
- Scheduled missions.
- Completed missions.
- Mission history.

Each mission card should show:
- Mission name.
- Location.
- Assigned drone.
- Start time.
- Mission status.
- Progress percentage.

Mission details should include:
- Mission overview.
- Assigned vehicles.
- Target cleaning zone.
- Progress.
- Collected waste.
- Mission timeline.

Include a well-designed mission creation flow as a UI-ready feature.

### G. Fleet Management

Create a fleet screen to monitor multiple vehicles.

Each drone should have:
- Unique identifier.
- Drone type.
- Operational status.
- Battery level.
- Current location.
- Current mission.
- Health status.

Create detailed drone profile screens.

Include:
- Battery monitoring.
- Connection status.
- Operational statistics.
- Maintenance alerts.
- Mission history.

Differentiate between marine cleaning drones and aerial detection drones.

Important: This application must not pretend to implement actual drone flight control unless a real communication protocol and backend integration are provided. Prepare the interface and service architecture for future integration.

### H. Environmental Reports

Create a reporting interface.

Users should be able to:

1. Create a pollution report.
2. Add a photograph.
3. Select pollution type.
4. Set or capture the location.
5. Add a description.
6. Submit the report.

Pollution categories:
- Plastic waste.
- Floating waste.
- Oil pollution.
- Other visible pollution.

Create a report history screen with:
- Pending reports.
- Under-review reports.
- Confirmed reports.
- Resolved reports.

Each report should have a details page.

Include polished form validation, image previews, and submission feedback.

### I. AI Environmental Intelligence

Create a dedicated screen for environmental intelligence.

Display:

- Overall pollution assessment.
- Pollution severity indicators.
- Identified hotspots.
- Priority cleaning areas.
- Environmental trends.
- Recommended cleaning actions.

Use charts and visualizations where they improve understanding.

Include a priority ranking:

- Critical.
- High.
- Medium.
- Low.

Provide explanations for AI recommendations instead of displaying unexplained scores.

Important: If no real AI service is connected, display sample insights clearly labeled as demonstration data. Do not represent generated sample analysis as actual environmental detection.

### J. Smart Maintenance

Create a maintenance dashboard.

Display:
- Healthy drones.
- Drones requiring attention.
- Critical maintenance alerts.
- Upcoming maintenance schedules.

Each maintenance item should include:
- Drone ID.
- Issue description.
- Severity.
- Date detected.
- Recommended action.
- Maintenance status.

### K. Profile & Settings

Include:
- User profile.
- Organization information.
- Account settings.
- Language selection.
- Theme selection.
- Notification preferences.
- Privacy settings.
- About AQUACLEAR.
- Logout.

Prepare the interface for Arabic, French, and English.

Support RTL layout when Arabic is selected.

---

## 7. Reusable Component System

Build a reusable component library.

Examples:

**UI components:**
- Button
- IconButton
- Input
- SearchBar
- Card
- Badge
- Avatar
- BottomSheet
- Modal
- Tabs
- EmptyState
- LoadingState
- ErrorState
- SkeletonLoader
- ProgressBar
- SectionHeader

**Domain components:**
- StatCard
- DroneCard
- DroneStatusBadge
- BatteryIndicator
- MissionCard
- PollutionZoneCard
- AIInsightCard
- ReportCard
- MaintenanceAlertCard
- MapMarker
- ActivityItem

Every component must be reusable, typed, and visually consistent.

Do not duplicate UI implementations across screens.

---

## 8. Recommended Folder Structure

Follow a feature-based architecture.

```text
src/
├── app/
│   ├── _layout.tsx
│   ├── index.tsx
│   ├── (auth)/
│   │   ├── _layout.tsx
│   │   ├── login.tsx
│   │   ├── register.tsx
│   │   └── forgot-password.tsx
│   │
│   ├── (onboarding)/
│   │   └── index.tsx
│   │
│   └── (tabs)/
│       ├── _layout.tsx
│       ├── index.tsx
│       ├── map.tsx
│       ├── operations.tsx
│       ├── reports.tsx
│       └── profile.tsx
│
├── components/
│   ├── ui/
│   ├── layout/
│   └── feedback/
│
├── features/
│   ├── dashboard/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── types/
│   │
│   ├── map/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── types/
│   │
│   ├── drones/
│   │   ├── components/
│   │   ├── screens/
│   │   ├── services/
│   │   └── types/
│   │
│   ├── operations/
│   │   ├── components/
│   │   ├── screens/
│   │   └── types/
│   │
│   ├── reports/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── types/
│   │
│   ├── intelligence/
│   │   ├── components/
│   │   ├── services/
│   │   └── types/
│   │
│   ├── maintenance/
│   ├── notifications/
│   └── profile/
│
├── hooks/
├── services/
│   ├── api/
│   ├── storage/
│   └── mock/
│
├── store/
├── constants/
│   ├── colors.ts
│   ├── spacing.ts
│   └── config.ts
│
├── theme/
├── types/
├── utils/
├── assets/
└── i18n/
```

Keep Expo Router route files lightweight. Put business logic and substantial screen implementations in their respective feature modules.

---

## 9. TypeScript & Code Quality

Use strict TypeScript.

Requirements:

- Avoid `any`.
- Define interfaces and types for every important data model.
- Use typed navigation and route parameters.
- Separate business logic from UI.
- Use custom hooks for reusable logic.
- Keep components small and focused.
- Use meaningful variable and function names.
- Avoid unnecessary prop drilling.
- Use Zustand only for appropriate global client state.
- Use TanStack Query for server state.
- Handle loading, error, success, and empty states.
- Implement reusable API service functions.
- Use Zod for input validation.
- Follow React Native performance best practices.

Define domain models for:

- User.
- Organization.
- Drone.
- DroneTelemetry.
- Mission.
- PollutionZone.
- EnvironmentalReport.
- AIInsight.
- MaintenanceRecord.
- Notification.

---

## 10. Backend & API Readiness

Do not assume a backend already exists.

Build a clean service layer that supports future backend integration.

Use mock services and realistic sample data for the initial implementation.

Separate:
- API clients.
- API endpoints.
- Data models.
- Mock data.
- Business logic.

Create an environment configuration for API URLs.

The application must work in demonstration mode without requiring a backend.

Clearly distinguish:
- Simulated telemetry.
- Real device telemetry.
- Sample AI analysis.
- Actual AI analysis.

Prepare future integration points for:
- Drone telemetry.
- Real-time location updates.
- Authentication.
- AI pollution detection.
- Image uploads.
- Notifications.
- Mission synchronization.

Never fabricate successful hardware communication.

---

## 11. UX & Interaction Requirements

The application should feel alive and responsive.

Implement:

- Smooth screen transitions.
- Subtle card animations.
- Press feedback on buttons.
- Loading skeletons.
- Animated progress indicators.
- Interactive charts.
- Bottom sheets.
- Pull-to-refresh.
- Confirmation dialogs for important actions.
- Toast notifications.
- Empty states with useful CTAs.
- Friendly error messages.

Pay special attention to:
- Touch target sizes.
- Keyboard handling.
- Safe areas.
- Scroll behavior.
- Accessibility labels.
- Contrast.
- Form usability.
- Arabic RTL compatibility.

Every visible button must have a meaningful interaction.

Do not create decorative controls that do nothing.

---

## 12. Development Strategy

Work in the following phases.

### Phase 1 — Project Foundation

- Inspect the existing project.
- Initialize Expo if needed.
- Configure TypeScript.
- Configure NativeWind.
- Configure Expo Router.
- Install and configure dependencies.
- Establish design tokens.
- Create the folder structure.
- Configure application-wide providers.

### Phase 2 — Design System

Build:
- Typography.
- Color system.
- Spacing system.
- Buttons.
- Inputs.
- Cards.
- Badges.
- Navigation.
- Loading and empty states.

Ensure visual consistency before building all screens.

### Phase 3 — Main Application

Implement:
1. Splash.
2. Onboarding.
3. Authentication.
4. Home dashboard.
5. Interactive map.
6. Operations.
7. Fleet management.
8. Environmental reports.
9. AI intelligence.
10. Maintenance.
11. Profile and settings.

### Phase 4 — Integration & State

- Add mock services.
- Implement state management.
- Add realistic sample data.
- Add form validation.
- Implement map interactions.
- Connect screens to shared state.
- Prepare backend integration.

### Phase 5 — Quality Assurance

- Check every screen.
- Test navigation.
- Test all interactions.
- Fix TypeScript errors.
- Fix styling issues.
- Verify NativeWind configuration.
- Check responsiveness across common device sizes.
- Check Arabic RTL behavior.
- Optimize rendering performance.

---

## 13. UI/UX Quality Benchmark

Use the quality of these products as inspiration for different aspects:

- Linear: Clean hierarchy and polished interactions.
- Apple: Simplicity and attention to detail.
- Stripe Dashboard: Information architecture and data presentation.
- Google Maps: Map interactions and geographic usability.
- Modern environmental technology platforms: Visual language and data visualization.

Do not copy their interfaces. Use them as quality benchmarks.

The final product should feel like a serious environmental technology startup application that could be presented to investors, municipalities, environmental organizations, and hackathon judges.

---

## 14. Important Implementation Rules

1. Do not build everything inside one giant component.
2. Do not create a generic dashboard template.
3. Do not use random colors or inconsistent spacing.
4. Do not use emoji as replacements for professional icons.
5. Do not use hardcoded mock data directly inside every component.
6. Do not mix API calls with UI components.
7. Do not use `any` to bypass TypeScript.
8. Do not leave buttons without functionality.
9. Do not claim real-time drone monitoring when using mock data.
10. Do not overcomplicate the architecture with unnecessary abstractions.
11. Keep all screens visually consistent.
12. Prioritize the mobile experience over desktop-style layouts.

## 15. Final Deliverable

Deliver a complete, runnable React Native application with:

- A professional AQUACLEAR visual identity.
- Beautiful and consistent UI/UX.
- Clean, feature-based folder structure.
- Strict TypeScript.
- Proper NativeWind configuration.
- Working navigation.
- Reusable components.
- Functional interactions.
- Realistic demonstration data.
- Interactive maps with simulated markers.
- Well-structured mock services.
- Backend-ready architecture.
- Responsive layouts.
- English, French, and Arabic localization foundations.

**Final objective:**

Build AQUACLEAR as a premium, intelligent environmental mobile platform — not just a collection of screens.

The result must be visually impressive, technically clean, easy to maintain, and ready for future integration with the physical AQUACLEAR drone ecosystem.

Before finishing, run the project, inspect the actual screens, fix errors, and verify that the application works end to end.
use design patterns .
always check git status and commit before pushing . 