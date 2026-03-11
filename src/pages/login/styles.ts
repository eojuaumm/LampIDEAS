import {
    Dimensions,
    StyleSheet
} from 'react-native';
import { themes } from '../../global/themes';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    boxTop: {
        height: Dimensions.get('window').height / 2
        ,
        width: '100%',
        backgroundColor: themes.colors.background,
        alignItems: 'center',
        justifyContent: 'flex-end',
    },
    boxMid: {
        height: Dimensions.get('window').height / 4,
        width: '100%',
        backgroundColor: themes.colors.background,
        //alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 37,
    },
    boxBot: {
        height: Dimensions.get('window').height / 2,
        width: '100%',
        backgroundColor: themes.colors.background,
        alignItems: 'center',
        //justifyContent: 'center',
    },
    logo: {
        width: 80,
        height: 80,
        marginVertical: -10,
    },
    titulo: {
        fontSize: 40,
        //fontWeight: 'bold',
        marginTop: 20,
        color: themes.colors.textcolor,
        fontFamily: 'valentines',
    },
    inputtext: {
        fontWeight: 'bold',
        marginLeft: 5,
        color: themes.colors.textcolor,
        marginTop: 20,
    },
    boxinput: {
        width: '100%',
        height: 40,
        borderWidth: 1,
        borderRadius: 40,
        marginTop: 10,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 5,
        backgroundColor: themes.colors.background2,
        borderColor: themes.colors.background2,
    },
    input: {
        height: '100%',
        width: '90%',
        //backgroundColor: 'red',
        borderRadius: 40,
        paddingLeft: 5,
    },
    button: {
        width: 200,
        height: 50,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: themes.colors.ciano2,
        borderRadius: 40,
        shadowColor: 'black',
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.29,
        shadowRadius: 4.65,
        elevation: 7,
    },
    buttontext: {
        fontSize: 18,
        color: 'white',
        fontWeight: 'bold',
    }
})