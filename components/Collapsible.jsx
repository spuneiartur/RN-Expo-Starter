import { ThemedText } from '@components';
import { IconSymbol } from '@components/ui';
import { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export function Collapsible({ children, title }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <View>
            <TouchableOpacity style={styles.heading} onPress={() => setIsOpen((value) => !value)} activeOpacity={0.8}>
                <IconSymbol
                    name='chevron.right'
                    size={18}
                    weight='medium'
                    style={{ transform: [{ rotate: isOpen ? '90deg' : '0deg' }] }}
                />

                <ThemedText type='defaultSemiBold'>{title}</ThemedText>
            </TouchableOpacity>
            {isOpen && <View style={styles.content}>{children}</View>}
        </View>
    );
}

const styles = StyleSheet.create((theme) => ({
    content: {
        marginLeft: theme.spacing.xl,
        marginTop: theme.spacing.xs,
    },
    heading: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: theme.spacing.xs,
    },
}));
