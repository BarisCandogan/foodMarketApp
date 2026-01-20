import { StyleSheet } from 'react-native';
import { colors } from '../../constants/Color/colors';

export const styles = StyleSheet.create({
    footer: {
        backgroundColor: colors.white,
        padding: 15,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    totalContainer: {
        flexDirection: 'row',
        gap: 5,
        backgroundColor: colors.white,
        borderRadius: 12,
        marginTop: 10,
    },
    totalLabel: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.darkGray,
    },
    totalPrice: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.primary,
    },
    checkoutButton: {
        borderRadius: 8,
        padding: 15,
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 20,
    },
});
