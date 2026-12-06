# Design Token System

A React Native application demonstrating the implementation of a centralised design token system using TypeScript.

## Project Overview

This project demonstrates how design tokens can be used to maintain consistent styling across multiple components in a React Native application.

Instead of repeating hardcoded styling values, the application uses a centralised theme file to manage colours, typography, spacing and border radius.

## Technologies Used

- React Native
- Expo
- TypeScript
- JavaScript
- Git and GitHub

## Project Structure

```text
design-token-system/
├── components/
│   ├── ActionButton.tsx
│   ├── ProfileCard.tsx
│   └── StatsCard.tsx
│
├── theme/
│   └── theme.ts
│
├── App.tsx
└── package.json
```

## Design Tokens

The `theme.ts` file contains the reusable design values:

- **Colors:** Primary, secondary, background, text and other colours.
- **Typography:** Standardised font sizes.
- **Spacing:** Consistent spacing values.
- **Border Radius:** Reusable corner radius values.

## Components

Three components were refactored to consume the centralised theme:

1. **ProfileCard:** Displays student profile information.
2. **StatsCard:** Displays learning progress statistics.
3. **ActionButton:** A reusable button component.

## Installation and Setup

1. Clone the repository:

   `git clone https://github.com/Toyin-OD/design-token-system.git`

2. Navigate into the project:

   `cd design-token-system`

3. Install dependencies:

   `npm install`

4. Start the application:

   `npx expo start`

5. To run in a browser:

   `npx expo start --web`
   
## Application Preview
![Student Dashboard](assets/dashboard.png)

## Author
Toyin-OD
