# Mobile Application Design – Practical Assignment

This project contains four React Native tasks demonstrating list performance, Flexbox layouts, platform-specific styling, and reusable design tokens.

## Task 1: List Performance

**Objective:** Compare ScrollView and FlatList by rendering 1,000 student records.

### ScrollView
- Renders all 1,000 items at once.
- Suitable for smaller lists.
- Can consume more memory when handling large datasets.

### FlatList
- Uses virtualization to render items as needed.
- More memory-efficient for large datasets.
- Suitable for displaying long lists.

### Implementation
A toggle button allows users to switch between ScrollView and FlatList and compare their behaviour.

### Conclusion
FlatList is generally more efficient for large datasets because it renders items progressively rather than rendering the entire list at once.

## Task 2: Flexbox Dashboard Layout

**Objective:** Recreate an investment dashboard layout using Flexbox.

### Implementation
The dashboard contains:
- Investment summary section.
- Location map section.
- Available Stocks section.
- Active Investments section.
- Fixed bottom navigation.

### Layout techniques
- Flexbox for arranging components.
- ScrollView for vertical scrolling.
- Horizontal ScrollViews for investment cards.
- Flexbox positioning to keep the bottom navigation fixed.

## Task 3: Platform-Specific Styling

**Objective:** Apply different shadow styles depending on the operating system.

### Implementation
The PlatformCard component uses React Native's `Platform.select()` to apply different styles.

- **iOS:** Uses shadowColor, shadowOffset, shadowOpacity and shadowRadius.
- **Android:** Uses elevation.
- **Web:** Uses a fallback shadow style.

### Testing
The component was tested on iOS and web. Yet to be tested on Android.

## Task 4: Design Token System

**Objective:** Create a reusable design token system and refactor three components to use it.

### Implementation
A central `theme.ts` file contains reusable design values, including:
- Colours.
- Typography.
- Spacing.
- Border radius.

Three components consume the shared theme:
- ProfileCard
- StatsCard
- ActionButton

### Benefits
- Consistent styling across components.
- Easier maintenance.
- Reusable design values.
- Changes can be made centrally without editing every component.

## Application Preview
![Student Dashboard](assets/dashboard.png)

## Technologies Used
- React Native
- Expo
- TypeScript
- JavaScript
- CSS-in-JS (StyleSheet)

## Project Structure

```text
design-token-system/
├── assets/
│   └── dashboard.png
├── components/
├── theme/
├── task1-List/

│   └── ListPerformance.tsx
├── task2-Flexbox/
│   ├── InvestmentDashboard.tsx
│   └── assets/
├── task3-Platform/
│   └── PlatformCard.tsx
├── App.tsx
├── Task2App.tsx
├── Task3App.tsx
├── Task4App.tsx
└── README.md
```