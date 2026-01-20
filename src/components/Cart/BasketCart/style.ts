import { StyleSheet } from 'react-native';
import { colors } from '../../../constants/Color/colors';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    marginBottom: 15,
    flexDirection: 'row',
    padding: 10,
    alignItems: 'center',
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  imageContainer: {
    width: 100,
    height: 120,
    borderRightWidth: 0.8,
    borderRightColor: colors.border,
  },
  image: {
    width: 100,
    height: '100%',

    resizeMode: 'contain',
  },
  cardContent: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.darkGray,
    marginBottom: 5,
  },
  price: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  quantityButton: {
    backgroundColor: colors.background,
    borderRadius: 20,
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantity: {
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 15,
    color: colors.darkGray,
  },
  removeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  removeButtonText: {
    color: colors.error,
    fontSize: 14,
    marginLeft: 5,
  },
});
