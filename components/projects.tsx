import React from "react";
import { ScrollView, StyleSheet, Text,View, TouchableOpacity } from "react-native";

const ProfileScreen: React.FC = ( => {

  return(
    <ScrollView style ={style.screen}>

      <StudentInfo
        fullname="John doe"
        jobPosition="ui/ux design"
        desc="We re passionate about creating beautiful design for startups"
        imagr={require('../../assets/omages/avatar-4.png')}/>

      <View style= {style.heading}>
            <text style={style.text}>Projects</text>
        <ThouchableOpacity style={style.btn}>
            <text style={style.btnText}>View all</text>
          
        </ThouchableOpacity>
       </View>

        <Project
          first={require('../../assets/images')}
          
         

    </ScrollView>
  )


})