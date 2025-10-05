import { useEffect, useRef, useState } from 'react';
import { Camera, useCameraDevice } from 'react-native-vision-camera';

export const useCameraHandler = (defaultResolution) => {
  const cameraRef = useRef(null);
  const device = useCameraDevice('back');
  const [recording, setRecording] = useState(false);
  const [resolution, setResolution] = useState(defaultResolution);

  useEffect(() => {
    setResolution(defaultResolution);
  }, [defaultResolution]);

  const startRecording = async ( onError) => {
    if (!cameraRef.current || !device) return;
    setRecording(true);
    console.log(resolution);
    try {
      await cameraRef.current.startRecording({
        flash: 'off',
        quality: resolution,
        onRecordingFinished: video => {
         // onFinish(video.path);
          setRecording(false);
        },
        onRecordingError: error => {
          onError(error);
          setRecording(false);
        },
      });
    } catch (err) {
      onError(err);
      setRecording(false);
    }
  };

  const stopRecording = () => {
    cameraRef.current?.stopRecording();
    setRecording(false);
  };

  return {
    cameraRef,
    device,
    recording,
    resolution,
    setResolution,
    startRecording,
    stopRecording,
  };
};
