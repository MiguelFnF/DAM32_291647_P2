import { StyleSheet } from 'react-native';


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#dfe6e9',
    alignItems: 'center'
  },
  tittle:{
    color: '#2d3436',
    fontSize: 20,
    fontWeight: 'blod',
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 2,
    textShadowColor: '#000',
    textShadow0ffset: {width: 2, height: 2},
    paddingBottom: 15,
  },
  box:{
    backgroundColor: '#F4BD0B',
    width: '100%',
    height: 100,
    justifyContent: 'flex-end'
  },
  boxImage:{
    backgroundColor: '#FAE18F',
    width: '100%',
    height: '100%',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
});

export default styles;
