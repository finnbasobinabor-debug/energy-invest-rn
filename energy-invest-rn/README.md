# Energy Invest (React Native lab)

Expo + TypeScript app built for the React Native lab exercises. The report is in
[`docs/react-native-lab-energy-invest.pdf`](docs/react-native-lab-energy-invest.pdf).

## Run
```bash
npm install
npx expo start      # press i for iOS Simulator, a for Android Emulator
```

## Where each exercise lives
| Exercise | Files |
|---|---|
| 1. ScrollView vs FlatList (1,000 items) | `src/screens/ScrollViewList.tsx`, `src/screens/FlatListList.tsx`, `src/data.ts`. Use the **ScrollView** and **FlatList** footer tabs, with the Perf Monitor open |
| 2. Flexbox header / scrollable body / fixed footer | `App.tsx` (shell), `src/screens/InvestScreen.tsx` (body) |
| 3. Platform shadow vs elevation | `src/components/StockCard.tsx`, `src/theme.ts` (`shadows.card`) |
| 4. Design tokens | `src/theme.ts`, consumed by `StockCard`, `FilterChip`, `PrimaryButton` |

## Results
Add your own measurements and iOS / Android screenshots here (see the PDF for the tables).
