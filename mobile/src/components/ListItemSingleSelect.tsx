import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Svg, { Path, G } from 'react-native-svg';
import { colors, fontSize } from '../tokens';

// ── Inline SVG icons (vector — crisp at any density) ─────────────

function ChaseIcon() {
  // 4 quadrant pieces of the Chase octagon, each translated to position
  // within a 32×32 canvas (positions derived from Figma inset percentages)
  return (
    <Svg width={32} height={32} viewBox="0 0 32 32" fill="none">
      {/* top piece  — inset 8.38% 9.71% 68.06% 35.83% */}
      <G transform="translate(11.466, 2.682)">
        <Path d="M0.943 0C0.419 0 0 0.423 0 0.944V7.539H17.429L9.49 0H0.943Z" fill="#005EB8" />
      </G>
      {/* right piece — inset 35.25% 7.71% 10.3% 68.74% */}
      <G transform="translate(21.997, 11.280)">
        <Path d="M7.534 0.943C7.534 0.419 7.117 0 6.59 0H0V17.425L7.534 9.492V0.943Z" fill="#005EB8" />
      </G>
      {/* bottom piece — inset 68.14% 34.58% 8.31% 10.96% */}
      <G transform="translate(3.507, 21.805)">
        <Path d="M16.483 7.537C17 7.537 17.426 7.114 17.426 6.593V0H0L7.933 7.535L16.484 7.537H16.483Z" fill="#005EB8" />
      </G>
      {/* left piece  — inset 10.37% 67.48% 35.17% 8.95% */}
      <G transform="translate(2.864, 3.318)">
        <Path d="M0 16.489C0 17.008 0.425 17.427 0.945 17.427H7.541V0L0.00999999 7.937L0 16.489Z" fill="#005EB8" />
      </G>
    </Svg>
  );
}

function RewardsIcon() {
  return (
    <Svg width={32} height={32} viewBox="0 0 28 28" fill="none">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M14.001 6.12598C14.3988 6.12607 14.7599 6.36177 14.918 6.72754L16.7178 10.8691L20.6738 10.959C21.0817 10.969 21.4428 11.2247 21.5869 11.6045C21.7309 11.9855 21.6291 12.4174 21.3301 12.6934L18.4326 15.3682L19.0996 19.623C19.1606 20.011 18.989 20.3973 18.6611 20.6133C18.4951 20.7223 18.3024 20.7773 18.1104 20.7773C17.9246 20.7773 17.74 20.7248 17.5771 20.623L14.001 18.3613L10.4248 20.623C10.0939 20.831 9.67175 20.8282 9.34277 20.6143C9.01579 20.3993 8.84237 20.013 8.90234 19.626L9.55273 15.3682L6.66895 12.6924C6.36895 12.4144 6.26999 11.9797 6.41699 11.5977C6.56408 11.2159 6.92902 10.963 7.33789 10.958L11.2832 10.9141L13.082 6.72949C13.2401 6.36378 13.6012 6.12598 13.999 6.12598H14.001ZM12.8643 12.3027C12.7083 12.6657 12.3519 12.9031 11.958 12.9072L9.86719 12.9297L9.86621 12.9307L11.3018 14.2617C11.5438 14.4877 11.6584 14.8195 11.6094 15.1475L11.2109 17.7598L13.4678 16.333C13.7938 16.128 14.2101 16.128 14.5361 16.333L16.7832 17.7539L16.375 15.1504C16.323 14.8214 16.4386 14.4867 16.6846 14.2607L18.1572 12.9033L16.0352 12.8545C15.6452 12.8455 15.2956 12.6109 15.1396 12.2529L14.0068 9.64746L12.8643 12.3027Z"
        fill="#005EB8"
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M14 0C21.72 0 28 6.28 28 14C28 21.72 21.72 28 14 28C6.28 28 0 21.72 0 14C0 6.28 6.28 0 14 0ZM14 2C7.383 2 2 7.383 2 14C2 20.617 7.383 26 14 26C20.617 26 26 20.617 26 14C26 7.383 20.617 2 14 2Z"
        fill="#005EB8"
      />
    </Svg>
  );
}

function BankIcon() {
  return (
    <Svg width={32} height={32} viewBox="0 0 26.2252 27.4528" fill="none">
      <Path
        d="M25.863 10.2298L13.778 0.229755C13.406 -0.0782445 12.867 -0.0762446 12.497 0.233755L0.582 10.2338C0.26 10.5048 0.142 10.9468 0.286 11.3418C0.43 11.7368 0.805 11.9998 1.225 11.9998H3.303V25.4528H0V27.4528H26V25.4528H23.225V11.9998H25.225C25.647 11.9998 26.023 11.7348 26.166 11.3388C26.309 10.9418 26.187 10.4988 25.863 10.2298ZM13.145 2.30176L22.449 9.99976H3.973L13.145 2.30176ZM5.304 11.9998H12.226V25.4528H5.304V11.9998ZM21.226 25.4528H14.226V11.9998H21.226V25.4528Z"
        fill={colors.icon.regular}
      />
    </Svg>
  );
}

export type LogoType = 'chase' | 'citi' | 'rewards' | 'bank';

function Logo({ type }: { type: LogoType }) {
  return (
    <View style={styles.logoSlot}>
      {type === 'chase'   && <ChaseIcon />}
      {type === 'rewards' && <RewardsIcon />}
      {type === 'bank'    && <BankIcon />}
      {type === 'citi'    && (
        <Image
          source={require('../../assets/logo-citi.png')}
          style={styles.logoImage}
        />
      )}
    </View>
  );
}

// ── Radio button ──────────────────────────────────────────────────

function RadioButton({ selected }: { selected: boolean }) {
  return (
    <View style={[styles.radioOuter, selected && styles.radioOuterSelected]}>
      {selected && <View style={styles.radioDot} />}
    </View>
  );
}

// ── Component ─────────────────────────────────────────────────────

interface ListItemSingleSelectProps {
  logoType: LogoType;
  primary: string;
  secondary?: string;
  selected: boolean;
  onPress: () => void;
  showDivider?: boolean;
}

export function ListItemSingleSelect({
  logoType,
  primary,
  secondary,
  selected,
  onPress,
  showDivider = true,
}: ListItemSingleSelectProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={styles.root}
    >
      <View style={styles.row}>
        <Logo type={logoType} />
        <View style={styles.textBlock}>
          <Text style={styles.primary} numberOfLines={2}>{primary}</Text>
          {secondary && <Text style={styles.secondary}>{secondary}</Text>}
        </View>
        <View style={styles.radioWrap}>
          <RadioButton selected={selected} />
        </View>
      </View>
      {showDivider && <View style={styles.divider} />}
    </TouchableOpacity>
  );
}

// ── Styles ────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  root: {
    backgroundColor: colors.background.primary,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 8,
    gap: 8,
  },

  // Logo slot — 64px wide, 40px tall (matches Figma)
  logoSlot: {
    width: 64,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  logoImage: {
    width: 32,
    height: 32,
    borderRadius: 6,
  },
  logoIconContainer: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },

  textBlock: {
    flex: 1,
    minWidth: 0,
  },
  primary: {
    fontSize: fontSize.bodyMedium,
    fontWeight: '400',
    color: colors.text.regular,
    lineHeight: 20,
  },
  secondary: {
    fontSize: fontSize.bodySmall,
    fontWeight: '400',
    color: colors.text.subdued,
    lineHeight: 16,
  },

  // Radio container — 40px tall with centred 24px button
  radioWrap: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border.track,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: {
    backgroundColor: colors.background.brand,
    borderColor: colors.background.brand,
  },
  radioDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.background.primary,
  },

  divider: {
    height: 1,
    backgroundColor: colors.border.decorative,
  },
});
