import React, {useState} from 'react';
// import {StyleSheet, Text, View} from 'react-native';
// import Button from './src/components/Button';
import Card from './src/components/Molecules/Card';

const App = () => {
  const [_, setCount] = useState(0);
  const onClick = () => setCount(prevCount => prevCount + 1);

  return (
    <>
        {/* <View style={styles.countContainer}>
          <Text>Count: {count}</Text>
        </View>
        <Button size="large" color="blue" title="Press Here" onClick={onClick}/>
        <Button size="medium" color="green" title="Press Here" onClick={onClick}/>
        <Button size="small" color="red" title="Press Here" onClick={onClick}/> */}
        <Card
          title="3amek"
          urlImage="https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQB8ivx4QwwAFC2DDeNITJMqx1ZLds_rZgOur8DWQtVPmj0BjAWq_IWWuSmzbI2xaN-Us24CvG2T9bbrAIBIDbdMShVNMG0EFH3fI7XdVs_6y625yciGWT6MMroJTaEZOqJhk5nWCGOCZ0&s=19"
          description="suuuuu"
          button={{ title: "Click Me", color: "blue", size: "medium", onClick: onClick }}
        />
        <Card
          title="fechel"
          urlImage="https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTyONSJwqfuXtDHXMIgtZXP08vwtGefnnXMtKATggEnnvNdOc6WMbjI-0E6X0eLigWgQHsIbo_I_U-uSRrSsIyQS5mWwaPID_x52P8KqY3yKjVAnUbeAZE_lp__kPKLJRirha-IE29td6P2&s=19"
          description="te3eb"
          button={{ title: "Click Me", color: "green", size: "small", onClick: onClick }}
        />
        <Card
          title="el patron"
          urlImage="https://scontent.ftun14-1.fna.fbcdn.net/v/t39.30808-1/411479744_3508658192782822_7917764905000549599_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=111&ccb=1-7&_nc_sid=e99d92&_nc_ohc=4wPnZs_rkx0Q7kNvwFRDNRV&_nc_oc=AdmK3Kpzs_ZbvgyT7YNyCHmWbBcAYi6gnvaTF1vHVhmoCTxrYBFlTPHoe0c8_0RxjQE&_nc_zt=24&_nc_ht=scontent.ftun14-1.fna&_nc_gid=qguXkTwR7OHQ8vP1EvoPCA&oh=00_Afg0-mGFHi12KZfQer9YGoHH04umSE1hsOCjeTD1BBqWZg&oe=691FA9E0"
          description="kesa7"
          button={{ title: "Click Me", color: "green", size: "small", onClick: onClick }}
        />
  </>
  );
};

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     paddingHorizontal: 10,
//   },
//   countContainer: {
//     alignItems: 'center',
//     padding: 10,
//   },
// });

export default App;