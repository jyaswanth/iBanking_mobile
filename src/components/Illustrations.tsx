import React from 'react';
import Svg, {Circle, Line, Path, Rect, Text as SvgText} from 'react-native-svg';
import {colors} from '../theme';

export const LockIllustration: React.FC = () => (
  <Svg width={200} height={170} viewBox="0 0 200 170" fill="none">
    <Circle cx="100" cy="88" r="62" fill="#EAE8F9" />
    <Circle cx="76" cy="24" r="4.5" fill={colors.primary} />
    <Circle cx="152" cy="48" r="10" fill={colors.coral} />
    <Circle cx="36" cy="70" r="4" fill={colors.teal} />
    <Circle cx="58" cy="138" r="9" fill={colors.orange} />
    <Circle cx="152" cy="132" r="4" fill={colors.blue} />
    <Path d="M84 72V60C84 51.2 91.2 44 100 44C108.8 44 116 51.2 116 60V72" stroke={colors.primaryLight} strokeWidth={7} strokeLinecap="round" />
    <Rect x="74" y="72" width="52" height="44" rx="8" fill={colors.primaryLight} stroke={colors.white} strokeWidth={3} />
    <Circle cx="100" cy="91" r="5" stroke={colors.white} strokeWidth={2} />
    <Line x1="100" y1="96" x2="100" y2="103" stroke={colors.white} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

export const SignUpIllustration: React.FC = () => (
  <Svg width={200} height={170} viewBox="0 0 200 170" fill="none">
    <Circle cx="100" cy="88" r="62" fill="#EAE8F9" />
    <Circle cx="76" cy="24" r="4.5" fill={colors.primary} />
    <Circle cx="152" cy="48" r="10" fill={colors.coral} />
    <Circle cx="36" cy="70" r="4" fill={colors.teal} />
    <Circle cx="58" cy="138" r="9" fill={colors.orange} />
    <Circle cx="152" cy="132" r="4" fill={colors.blue} />
    <Rect x="77" y="42" width="46" height="86" rx="8" fill={colors.primaryLight} stroke={colors.white} strokeWidth={3} />
    <Circle cx="100" cy="76" r="9" stroke={colors.white} strokeWidth={2} />
    <Path d="M86 98C86 91 92 87 100 87C108 87 114 91 114 98" stroke={colors.white} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

export const ShieldSuccessIllustration: React.FC = () => (
  <Svg width={260} height={180} viewBox="0 0 260 180" fill="none">
    <Circle cx="130" cy="115" r="70" fill="#F2F1F9" />
    <Rect x="78" y="24" width="66" height="122" rx="12" fill={colors.white} stroke={colors.primary} strokeWidth={4} />
    <Circle cx="111" cy="82" r="15" fill={colors.primary} />
    <Path d="M104 82L109 87L118 77" stroke={colors.white} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M148 64L176 74V100C176 118 164 132 148 138C132 132 120 118 120 100V74L148 64Z" fill={colors.primary} />
    <Rect x="186" y="106" width="36" height="32" rx="6" fill={colors.orange} />
    <Path d="M194 106V98C194 92.5 198.5 88 204 88C209.5 88 214 92.5 214 98V106" stroke={colors.orange} strokeWidth={4} />
    <Circle cx="204" cy="122" r="4" fill={colors.white} />
  </Svg>
);

export const TransactionSuccessIllustration: React.FC = () => (
  <Svg width={260} height={175} viewBox="0 0 260 175" fill="none">
    <Circle cx="130" cy="100" r="68" fill="#F2F1F9" />
    <Rect x="64" y="42" width="110" height="72" rx="10" fill={colors.coral} transform="rotate(-10 64 42)" />
    <Rect x="94" y="48" width="115" height="74" rx="10" fill={colors.primary} />
    <Circle cx="152" cy="48" r="14" fill={colors.white} />
    <Path d="M152 42V54M146 48H158" stroke={colors.primary} strokeWidth={2.5} strokeLinecap="round" />
    <Circle cx="202" cy="120" r="18" fill={colors.orange} />
    <SvgText x="196" y="126" fill={colors.white} fontSize="18" fontWeight="bold">$</SvgText>
    <Path d="M126 118L142 124V139C142 149 135 157 126 161C117 157 110 149 110 139V124L126 118Z" fill={colors.blue} />
    <Path d="M120 138L124 142L132 133" stroke={colors.white} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const WalletCoinsIllustration: React.FC = () => (
  <Svg width={250} height={160} viewBox="0 0 250 160" fill="none">
    <Circle cx="125" cy="95" r="62" fill="#F2F1F9" />
    <Rect x="54" y="64" width="66" height="48" rx="10" fill={colors.primary} />
    <Rect x="94" y="80" width="28" height="14" rx="5" fill={colors.blue} />
    <Rect x="150" y="22" width="52" height="84" rx="8" fill={colors.white} stroke={colors.primary} strokeWidth={3} />
    <Circle cx="176" cy="64" r="16" fill={colors.orange} />
    <SvgText x="171" y="70" fill={colors.white} fontSize="16" fontWeight="bold">$</SvgText>
    <Circle cx="132" cy="44" r="15" fill={colors.orange} />
    <SvgText x="127" y="50" fill={colors.white} fontSize="16" fontWeight="bold">$</SvgText>
    <Circle cx="76" cy="116" r="14" fill={colors.orange} />
    <Circle cx="196" cy="116" r="14" fill={colors.orange} />
  </Svg>
);

export const PiggyIllustration: React.FC = () => (
  <Svg width={240} height={160} viewBox="0 0 240 160" fill="none">
    <Circle cx="120" cy="90" r="62" fill="#F2F1F9" />
    <Circle cx="115" cy="92" r="38" fill="#F9C5B8" />
    <Circle cx="152" cy="92" r="12" fill="#F9C5B8" />
    <Circle cx="102" cy="82" r="3" fill={colors.textPrimary} />
    <Rect x="82" y="48" width="44" height="72" rx="7" fill={colors.primary} />
    <Circle cx="104" cy="80" r="10" fill={colors.orange} />
    <Circle cx="176" cy="46" r="14" fill={colors.orange} />
    <SvgText x="171" y="52" fill={colors.white} fontSize="15" fontWeight="bold">$</SvgText>
  </Svg>
);

export const ExchangeIllustration: React.FC = () => (
  <Svg width={240} height={160} viewBox="0 0 240 160" fill="none">
    <Circle cx="120" cy="86" r="60" fill="#F2F1F9" />
    <Rect x="90" y="26" width="60" height="106" rx="10" fill={colors.white} stroke={colors.primary} strokeWidth={3} />
    <Circle cx="120" cy="60" r="14" fill={colors.orange} />
    <SvgText x="115" y="66" fill={colors.white} fontSize="15" fontWeight="bold">$</SvgText>
    <Circle cx="120" cy="98" r="14" fill={colors.orange} />
    <SvgText x="115" y="104" fill={colors.white} fontSize="15" fontWeight="bold">£</SvgText>
    <Circle cx="54" cy="78" r="16" fill={colors.orange} />
    <Circle cx="192" cy="54" r="16" fill={colors.orange} />
  </Svg>
);
