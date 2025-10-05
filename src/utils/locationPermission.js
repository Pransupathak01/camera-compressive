import { Alert, Platform } from "react-native"
import { check, request, PERMISSIONS, RESULTS, openSettings } from 'react-native-permissions';
import Geolocation from 'react-native-geolocation-service';

// Choose permission depending on platform
const getLocationPermission = () => {
  return Platform.OS === 'android'
    ? PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION
    : PERMISSIONS.IOS.LOCATION_WHEN_IN_USE;
};

// Check & handle permission
export const checkLocationPermissions = async() =>{
     const permission = getLocationPermission();
     let status = await check(permission);

     if(status === RESULTS.GRANTED){
          return "granted"
     }else if(status === RESULTS.DENIED){
          return "denied"
     }else if (status === RESULTS.BLOCKED){
          return "blocked"
     }
return status;
}

// Request permission if denied
export const requestLocationPermission = async() =>{
    const permission = getLocationPermission();
    const status = await request(permission);
    return status;
}

// Get current location
export const getCurrentLocation = async () =>{
     return new Promise((resolve,reject)=>{
          Geolocation.getCurrentPosition(
               position => resolve(position.coords),
               error => reject(error),
               {enableHighAccuracy:true, timeout:15000, maximumAge: 10000}
          );
     });
};

// Open app settings
export const openAppSettings = () =>{
     openSettings().catch(()=>{
          Alert.alert("Unable to open Settings")
     });
};