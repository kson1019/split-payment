import { View, ScrollView, StyleSheet } from 'react-native';
import { StatusBar } from '../components/StatusBar';
import { PageHeader } from '../components/PageHeader';
import { ListItem } from '../components/ListItem';
import { LinkWithIcon } from '../components/LinkWithIcon';
import { NextCta } from '../components/NextCta';
import { BottomNavBar } from '../components/BottomNavBar';
import { colors } from '../tokens';

const METHODS = [
  { id: '1', primaryText: 'TOTAL CHECKING (...9876)', secondaryText: '$10,557.47 available balance' },
  { id: '2', primaryText: 'SAPPHIRE PREFERRED (...4555)', secondaryText: '$8,200.00 available credit', tag: 'Chase Pay Over Time℠ available' },
  { id: '3', primaryText: 'FREEDOM UNLIMITED (...2341)', secondaryText: '$5,000.00 available credit' },
];

interface Props {
  selectedId: string;
  onSelect: (id: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function PaymentMethodScreen({ selectedId, onSelect, onNext, onBack }: Props) {
  return (
    <View style={styles.screen}>
      <StatusBar platform="ios" />
      <PageHeader title="Payment method" onBack={onBack} onClose={onBack} />

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {METHODS.map(m => (
          <ListItem
            key={m.id}
            primaryText={m.primaryText}
            secondaryText={m.secondaryText}
            tag={m.tag}
            selected={m.id === selectedId}
            onPress={() => onSelect(m.id)}
          />
        ))}
        <LinkWithIcon label="Add payment method" />
      </ScrollView>

      <NextCta label="Next" variant="sticky" onPress={onNext} disabled={!selectedId} />
      <BottomNavBar />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingTop: 16,
  },
});
