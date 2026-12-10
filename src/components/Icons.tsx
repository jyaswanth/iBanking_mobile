import React from 'react';
import Svg, {Circle, Line, Path, Rect} from 'react-native-svg';
import {colors} from '../theme';

interface IconProps {
  size?: number;
  color?: string;
}

export const BackIcon: React.FC<IconProps> = ({size = 24, color = colors.textPrimary}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M15 18L9 12L15 6" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const CloseIcon: React.FC<IconProps> = ({size = 22, color = colors.textSecondary}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M18 6L6 18M6 6L18 18" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

export const CheckIcon: React.FC<IconProps> = ({size = 20, color = colors.primary}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M5 13L9 17L19 7" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const ChevronDownIcon: React.FC<IconProps> = ({size = 20, color = colors.textSecondary}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M6 9L12 15L18 9" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const ChevronRightIcon: React.FC<IconProps> = ({size = 20, color = colors.textSecondary}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 6L15 12L9 18" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const ChevronsUpDownIcon: React.FC<IconProps> = ({size = 18, color = colors.textSecondary}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M7 15L12 20L17 15M7 9L12 4L17 9" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const EyeIcon: React.FC<IconProps & {off?: boolean}> = ({size = 20, color = colors.textSecondary, off}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M1 12C2.73 7.61 7 4.5 12 4.5C17 4.5 21.27 7.61 23 12C21.27 16.39 17 19.5 12 19.5C7 19.5 2.73 16.39 1 12Z"
      stroke={color}
      strokeWidth={1.8}
    />
    <Circle cx="12" cy="12" r="3" stroke={color} strokeWidth={1.8} />
    {off && <Line x1="3" y1="3" x2="21" y2="21" stroke={color} strokeWidth={1.8} strokeLinecap="round" />}
  </Svg>
);

export const SearchIcon: React.FC<IconProps> = ({size = 22, color = colors.textSecondary}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="11" cy="11" r="7" stroke={color} strokeWidth={1.8} />
    <Path d="M20 20L16.2 16.2" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
  </Svg>
);

export const BellIcon: React.FC<IconProps> = ({size = 24, color = colors.white}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M18 8A6 6 0 0 0 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z"
      fill={color}
      stroke={color}
      strokeWidth={1.5}
      strokeLinejoin="round"
    />
    <Path d="M13.73 21A2 2 0 0 1 10.27 21" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

export const HomeIcon: React.FC<IconProps & {filled?: boolean}> = ({size = 22, color = colors.textSecondary, filled}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M3 10.5L12 3L21 10.5V20C21 20.55 20.55 21 20 21H15V15H9V21H4C3.45 21 3 20.55 3 20V10.5Z"
      fill={filled ? color : 'none'}
      stroke={color}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
  </Svg>
);

export const MailIcon: React.FC<IconProps & {filled?: boolean}> = ({size = 22, color = colors.textSecondary, filled}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect
      x="3"
      y="5"
      width="18"
      height="14"
      rx="2"
      fill={filled ? color : 'none'}
      stroke={color}
      strokeWidth={1.8}
    />
    <Path
      d="M3 7L12 13L21 7"
      stroke={filled ? colors.primary : color}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
  </Svg>
);

export const SettingsIcon: React.FC<IconProps> = ({size = 22, color = colors.textSecondary}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="3" stroke={color} strokeWidth={1.8} />
    <Path
      d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1 1.51 1H21a2 2 0 0 1 0 4h-.09c-.74 0-1.25.4-1.51 1Z"
      stroke={color}
      strokeWidth={1.6}
    />
  </Svg>
);

export const PlusIcon: React.FC<IconProps> = ({size = 24, color = colors.white}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 5V19M5 12H19" stroke={color} strokeWidth={2.2} strokeLinecap="round" />
  </Svg>
);

export const FingerprintIcon: React.FC<IconProps> = ({size = 56, color = colors.primary}) => (
  <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <Path d="M32 10C20 10 12 18 12 30" stroke={color} strokeWidth={2.6} strokeLinecap="round" />
    <Path d="M52 30C52 18 44 10 32 10" stroke={color} strokeWidth={2.6} strokeLinecap="round" />
    <Path d="M18 32C18 22 24 16 32 16C40 16 46 22 46 32C46 40 43 47 39 52" stroke={color} strokeWidth={2.6} strokeLinecap="round" />
    <Path d="M24 32C24 26 27.5 22 32 22C36.5 22 40 26 40 32C40 40 36 48 30 54" stroke={color} strokeWidth={2.6} strokeLinecap="round" />
    <Path d="M30 32C30 30 31 28 32 28C33 28 34 30 34 32C34 39 30 46 24 52" stroke={color} strokeWidth={2.6} strokeLinecap="round" />
    <Path d="M13 38C13 44 16 49 20 53" stroke={color} strokeWidth={2.6} strokeLinecap="round" />
    <Path d="M51 37C51 43 48 48 45 52" stroke={color} strokeWidth={2.6} strokeLinecap="round" />
  </Svg>
);

export const FaceIdIcon: React.FC<IconProps> = ({size = 56, color = colors.primary}) => (
  <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <Path d="M10 22V14C10 11.8 11.8 10 14 10H22" stroke={color} strokeWidth={3} strokeLinecap="round" />
    <Path d="M42 10H50C52.2 10 54 11.8 54 14V22" stroke={color} strokeWidth={3} strokeLinecap="round" />
    <Path d="M54 42V50C54 52.2 52.2 54 50 54H42" stroke={color} strokeWidth={3} strokeLinecap="round" />
    <Path d="M22 54H14C11.8 54 10 52.2 10 50V42" stroke={color} strokeWidth={3} strokeLinecap="round" />
    <Line x1="23" y1="24" x2="23" y2="29" stroke={color} strokeWidth={3} strokeLinecap="round" />
    <Line x1="41" y1="24" x2="41" y2="29" stroke={color} strokeWidth={3} strokeLinecap="round" />
    <Path d="M32 24V34C32 35.5 31 36 29.5 36" stroke={color} strokeWidth={3} strokeLinecap="round" />
    <Path d="M24 42C26.5 45 37.5 45 40 42" stroke={color} strokeWidth={3} strokeLinecap="round" />
  </Svg>
);

export const SwapArrowsIcon: React.FC<IconProps> = ({size = 28}) => (
  <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <Path d="M10 6V24M10 24L5 19M10 24L15 19" stroke={colors.primary} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M22 26V8M22 8L17 13M22 8L27 13" stroke={colors.coral} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const MapPinIcon: React.FC<IconProps> = ({size = 22, color = colors.primary}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2Z"
      fill={color}
    />
    <Circle cx="12" cy="9" r="2.8" fill={colors.white} />
  </Svg>
);

export const BankIcon: React.FC<IconProps> = ({size = 24, color = colors.white}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M3 10H21L12 4L3 10Z" fill={color} />
    <Rect x="5" y="12" width="2" height="6" fill={color} />
    <Rect x="11" y="12" width="2" height="6" fill={color} />
    <Rect x="17" y="12" width="2" height="6" fill={color} />
    <Rect x="3" y="19" width="18" height="2" fill={color} />
  </Svg>
);

export const WalletIcon: React.FC<IconProps> = ({size = 26, color = colors.primary}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="2" y="5" width="20" height="14" rx="3" fill={color} />
    <Rect x="14" y="10" width="8" height="4" rx="1.5" fill={colors.white} fillOpacity={0.3} />
    <Circle cx="17" cy="12" r="1.2" fill={colors.white} />
  </Svg>
);

export const TransferShortcutIcon: React.FC<IconProps> = ({size = 26, color = colors.coral}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="4" width="9" height="12" rx="2" stroke={color} strokeWidth={2} />
    <Rect x="12" y="8" width="9" height="12" rx="2" stroke={color} strokeWidth={2} />
  </Svg>
);

export const WithdrawShortcutIcon: React.FC<IconProps> = ({size = 26, color = colors.blue}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="4" width="18" height="4" rx="1" fill={color} />
    <Rect x="7" y="8" width="10" height="12" rx="1.5" fill={color} fillOpacity={0.85} />
    <Line x1="12" y1="11" x2="12" y2="17" stroke={colors.white} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

export const PrepaidShortcutIcon: React.FC<IconProps> = ({size = 26, color = colors.orange}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="6" y="2" width="12" height="20" rx="2.5" stroke={color} strokeWidth={2} />
    <Path d="M12 8V16M14 9.5C14 8.7 13.1 8 12 8C10.9 8 10 8.7 10 9.5C10 10.3 10.9 11 12 11C13.1 11 14 11.7 14 12.5C14 13.3 13.1 14 12 14C10.9 14 10 13.3 10 12.5" stroke={color} strokeWidth={1.6} strokeLinecap="round" />
  </Svg>
);

export const BillShortcutIcon: React.FC<IconProps> = ({size = 26, color = colors.teal}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M5 3H19V21L16 19L12 21L8 19L5 21V3Z" fill={color} />
    <Line x1="8" y1="8" x2="16" y2="8" stroke={colors.white} strokeWidth={1.8} strokeLinecap="round" />
    <Line x1="8" y1="12" x2="14" y2="12" stroke={colors.white} strokeWidth={1.8} strokeLinecap="round" />
  </Svg>
);

export const PiggyShortcutIcon: React.FC<IconProps> = ({size = 26, color = colors.primaryLight}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="13" r="7" fill={color} />
    <Circle cx="18.5" cy="13" r="2" fill={color} />
    <Rect x="8" y="18" width="2.5" height="3" rx="1" fill={color} />
    <Rect x="14" y="18" width="2.5" height="3" rx="1" fill={color} />
    <Line x1="10" y1="4" x2="14" y2="4" stroke={colors.orange} strokeWidth={2.5} strokeLinecap="round" />
  </Svg>
);

export const CreditCardShortcutIcon: React.FC<IconProps> = ({size = 26, color = colors.orange}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="2" y="5" width="20" height="14" rx="2.5" fill={color} />
    <Rect x="2" y="9" width="20" height="3" fill={colors.white} fillOpacity={0.5} />
    <Rect x="5" y="14" width="5" height="2" rx="1" fill={colors.white} />
  </Svg>
);

export const ReportShortcutIcon: React.FC<IconProps> = ({size = 26, color = colors.primary}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="4" y="3" width="16" height="18" rx="2" fill={color} />
    <Rect x="7" y="7" width="4" height="4" rx="0.5" fill={colors.white} />
    <Line x1="13" y1="8" x2="17" y2="8" stroke={colors.white} strokeWidth={1.8} strokeLinecap="round" />
    <Line x1="7" y1="14" x2="17" y2="14" stroke={colors.white} strokeWidth={1.8} strokeLinecap="round" />
    <Line x1="7" y1="17" x2="14" y2="17" stroke={colors.white} strokeWidth={1.8} strokeLinecap="round" />
  </Svg>
);

export const BeneficiaryShortcutIcon: React.FC<IconProps> = ({size = 26, color = colors.coral}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="4" y="3" width="15" height="18" rx="2" fill={color} />
    <Circle cx="11.5" cy="9.5" r="2.5" fill={colors.white} />
    <Path d="M7.5 16C7.5 13.8 9.3 12.5 11.5 12.5C13.7 12.5 15.5 13.8 15.5 16" fill={colors.white} />
  </Svg>
);
