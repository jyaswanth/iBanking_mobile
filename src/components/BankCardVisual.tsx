import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Svg, {Circle, Path} from 'react-native-svg';
import {CardItem} from '../data/mockData';
import {colors, fonts, radii, shadows} from '../theme';
import {formatCurrency} from '../utils/format';

interface BankCardVisualProps {
  card: CardItem;
  stacked?: boolean;
  onPress?: () => void;
}

/**
 * Visa (indigo/blue) or Mastercard (amber/gold) card visual matching the screenshots.
 */
export const BankCardVisual: React.FC<BankCardVisualProps> = ({card, stacked = false, onPress}) => {
  const isVisa = card.variant === 'visa';
  const Container: React.ComponentType<any> = onPress ? TouchableOpacity : View;

  return (
    <View style={styles.outer}>
      <Container
        onPress={onPress}
        activeOpacity={0.9}
        style={[
          styles.card,
          {backgroundColor: isVisa ? '#1E1671' : '#F6B138'},
          shadows.floating,
        ]}>
        {/* Background decorative shapes */}
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
          <Svg width="100%" height="100%" viewBox="0 0 327 194" preserveAspectRatio="none">
            {isVisa ? (
              <>
                <Path d="M130 0C195 42 225 112 205 194H327V0H130Z" fill="#1268FB" />
                <Circle cx="285" cy="48" r="68" fill="#4DB4FF" fillOpacity={0.85} />
              </>
            ) : (
              <>
                <Circle cx="52" cy="30" r="65" fill="#FBE094" fillOpacity={0.45} />
                <Path d="M210 0C250 40 265 125 225 194H327V0H210Z" fill="#FCD06B" fillOpacity={0.45} />
                <Circle cx="165" cy="135" r="24" fill="#FFF3D1" fillOpacity={0.35} />
                <Circle cx="195" cy="68" r="10" fill="#FFF3D1" fillOpacity={0.35} />
              </>
            )}
          </Svg>
        </View>

        <Text style={styles.holderName}>{card.holderName}</Text>
        <Text style={styles.cardLabel}>{card.label}</Text>
        <Text style={styles.cardNumber}>{card.maskedNumber}</Text>

        <View style={styles.bottomRow}>
          <Text style={styles.balance}>
            {formatCurrency(card.balance, {decimals: 2})}
          </Text>
          {isVisa ? (
            <Text style={styles.visaLogo}>VISA</Text>
          ) : (
            <View style={styles.mcCircles}>
              <View style={[styles.mcCircle, {backgroundColor: '#FFFFFF'}]} />
              <View style={[styles.mcCircle, {backgroundColor: '#FDE8B7', marginLeft: -10}]} />
            </View>
          )}
        </View>
      </Container>

      {stacked && (
        <>
          <View style={styles.stackLayer1} />
          <View style={styles.stackLayer2} />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  outer: {
    alignItems: 'center',
  },
  card: {
    width: '100%',
    height: 194,
    borderRadius: radii.lg,
    paddingHorizontal: 22,
    paddingVertical: 20,
    overflow: 'hidden',
    justifyContent: 'space-between',
    zIndex: 3,
  },
  holderName: {
    fontFamily: fonts.medium,
    fontSize: 22,
    color: colors.white,
  },
  cardLabel: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.white,
    opacity: 0.9,
    marginTop: 10,
  },
  cardNumber: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.white,
    letterSpacing: 1.2,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  balance: {
    fontFamily: fonts.semiBold,
    fontSize: 20,
    color: colors.white,
  },
  visaLogo: {
    fontFamily: fonts.bold,
    fontSize: 20,
    fontStyle: 'italic',
    color: colors.white,
    letterSpacing: 1,
  },
  mcCircles: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mcCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  stackLayer1: {
    width: '88%',
    height: 10,
    backgroundColor: colors.coral,
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
    zIndex: 2,
  },
  stackLayer2: {
    width: '78%',
    height: 9,
    backgroundColor: colors.primaryLight,
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
    zIndex: 1,
  },
});
