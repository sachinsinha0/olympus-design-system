/**
 * Olympus MUI Design System — Theme Configuration
 *
 * This file implements all design tokens from the Olympus MUI Figma library.
 * It is the single source of truth for runtime token values.
 *
 * Figma source: https://www.figma.com/design/VCFZJgU9KnGWy7KtxBxSy1/Olympus-MUI
 *
 * Usage:
 *   import { lightTheme, darkTheme } from './olympusTheme';
 *   <ThemeProvider theme={lightTheme}> ... </ThemeProvider>
 */
declare module '@mui/material/styles' {
    interface TypographyVariants {
        buttonLarge: React.CSSProperties;
        buttonMedium: React.CSSProperties;
        buttonSmall: React.CSSProperties;
        alertTitle: React.CSSProperties;
        inputLabel: React.CSSProperties;
        inputText: React.CSSProperties;
        helperText: React.CSSProperties;
        chip: React.CSSProperties;
        tooltip: React.CSSProperties;
        tableHeader: React.CSSProperties;
        badgeLabel: React.CSSProperties;
        avatarInitials: React.CSSProperties;
        menuItem: React.CSSProperties;
        menuItemDense: React.CSSProperties;
        listSubheader: React.CSSProperties;
        bottomNavActiveLabel: React.CSSProperties;
    }
    interface TypographyVariantsOptions {
        buttonLarge?: React.CSSProperties;
        buttonMedium?: React.CSSProperties;
        buttonSmall?: React.CSSProperties;
        alertTitle?: React.CSSProperties;
        inputLabel?: React.CSSProperties;
        inputText?: React.CSSProperties;
        helperText?: React.CSSProperties;
        chip?: React.CSSProperties;
        tooltip?: React.CSSProperties;
        tableHeader?: React.CSSProperties;
        badgeLabel?: React.CSSProperties;
        avatarInitials?: React.CSSProperties;
        menuItem?: React.CSSProperties;
        menuItemDense?: React.CSSProperties;
        listSubheader?: React.CSSProperties;
        bottomNavActiveLabel?: React.CSSProperties;
    }
    interface PaletteColor {
        shades?: {
            hover?: string;
            select?: string;
            '12p'?: string;
            '30p'?: string;
            '50p'?: string;
            '160p'?: string;
            '190p'?: string;
        };
    }
    interface SimplePaletteColorOptions {
        shades?: Record<string, string>;
    }
    interface Palette {
        brand: {
            bright: string;
            darker: string;
        };
        other: {
            divider: string;
            outlinedBorder: string;
            backdropOverlay: string;
            filledInputBackground: string;
            standardInputLine: string;
            snackbar: string;
            ratingActive: string;
        };
        extended: Record<string, Record<string | number, string>>;
    }
    interface PaletteOptions {
        brand?: {
            bright: string;
            darker: string;
        };
        other?: {
            divider: string;
            outlinedBorder: string;
            backdropOverlay: string;
            filledInputBackground: string;
            standardInputLine: string;
            snackbar: string;
            ratingActive: string;
        };
        extended?: Record<string, Record<string | number, string>>;
    }
}
export declare const lightTheme: import("@mui/material/styles").Theme;
export declare const darkTheme: import("@mui/material/styles").Theme;
export default lightTheme;
//# sourceMappingURL=olympusTheme.d.ts.map