//Class component lifecycle methods
import React, { Component,  } from 'react'
import { View, Button, Text} from 'react-native';

export default class ClassCoLifecycle_Ms extends Component {
    constructor(props) {
        console.log("constructor");
        super(props);
        this.state = {
            count: 0
        };
    }

    componentDidMount() {
        console.log("componentDidMount");
       let title = `You clicked ${this.state.count} times`;
    }
    componentDidUpdate() {
       console.log("componentDidUpdate");
       let title = `You clicked ${this.state.count} times`;
    }


    render() {
        console.log("render");
        return (
            <View style={{flex:1 , justifyContent: 'center', alignItems: 'center'}}>
                <Text>You clicked {this.state.count} times</Text>
                <Button title='Click Me' onPress={() => this.setState({ count: this.state.count + 1 })}>
                </Button>
            </View>
        );
    }

    componentWillUnmount(){
        console.log("componentWillUnmount");
    }
}
