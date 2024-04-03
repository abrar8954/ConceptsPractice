import React, { Component,  } from 'react'
import { View, Button, Text, FlatList, LogBox} from 'react-native';

export default class LogBoxPrCC extends Component {
    componentDidMount() {
        console.log("componentDidMount");
        // LogBox.ignoreLogs(['Setting a timer']);
    }
    
    constructor(props) {
        console.log("constructor");
        super(props);
        this.state = {
            DATA: [{value: 1}, {value: 2}, {value: 3}]
        };
    }

    
    render() {
        console.log("render");


        return (
            <View style={{flex:1 , justifyContent: 'center', alignItems: 'center'}}>
                <Text>React Native</Text>
                <FlatList
                data={this.state.DATA}
                renderItem={({item, index}) => {
                    return <Text>Value: {item.value}</Text>
                }}
            />
            </View>
        );
    }

}
