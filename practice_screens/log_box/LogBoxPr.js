import { StyleSheet, Text, View, LogBox, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
const _ = require('lodash');

const LogBoxPr = () => {
    let arr = [{value: 1}, {value: 2}, {value: 3}]
    // const { data, setData } = useState(arr);

    // useEffect(() => {
        console.log("yes....");
        LogBox.ignoreLogs(['fontFamily "JosefinSans_300Light" is not a system font and has not been loaded through Font']);
        // LogBox.ignoreAllLogs();
        const _console = _.clone(console);
        console.log(_console);
        console.warn = (message) => {
            // if (message.indexOf('fontFamily "JosefinSans_300Light" is not a system font and has not been loaded through Font') <= -1) {
                _console.warn(message);
                console.log(message);
            // }
        };
    // });

// console.warn(_console)

    return (
        <View>
            <Text style={{fontFamily: "JosefinSans_300Light"}}>LogBoxPr</Text>
            <FlatList
                data={arr}
                renderItem={({item, index}) => {
                    return <Text>Value: {item.value}</Text>
                }}
            />
        </View>
    )
}

export default LogBoxPr

const styles = StyleSheet.create({})

