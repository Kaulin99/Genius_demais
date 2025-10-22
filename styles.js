import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

    container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  board: {
    width: 300,
    height: 300,
    position: 'relative',
  },
  row: {
    flex: 1,
    flexDirection: 'row',
  },
  button: {
    flex: 1,
    margin: 5,
  },
  green: { backgroundColor: '#00FF00' },
  red: { backgroundColor: '#FF0000' },
  yellow: { backgroundColor: '#FFFF00' },
  blue: { backgroundColor: '#0000FF' },
  topLeft: { borderTopLeftRadius: 150 },
  topRight: { borderTopRightRadius: 150 },
  bottomLeft: { borderBottomLeftRadius: 150 },
  bottomRight: { borderBottomRightRadius: 150 },
  active: { opacity: 0.4 },

  // círculo central
  centerCircle: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 120,
    height: 120,
    marginLeft: -60,
    marginTop: -60,
    borderRadius: 60,
    backgroundColor: '#111',
    borderWidth: 4,
    borderColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  startButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  startText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default styles;