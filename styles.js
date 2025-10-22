import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

    container: {
    flex: 1,
    backgroundColor: '#141212ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  board: {
    width: 400,
    height: 400,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
  },
  button: {
    flex: 1,
    margin: 10,
  },

  green: { backgroundColor: '#00FF00' },
  red: { backgroundColor: '#FF0000' },
  yellow: { backgroundColor: '#FFFF00' },
  blue: { backgroundColor: '#0000FF' },

  topLeft: {
    borderTopLeftRadius: 180,
  },
  topRight: {
    borderTopRightRadius: 180,
  },
  bottomLeft: {
    borderBottomLeftRadius: 180,
  },
  bottomRight: {
    borderBottomRightRadius: 180,
  },

  active: {
    opacity: 0.3,
  },

});

export default styles;