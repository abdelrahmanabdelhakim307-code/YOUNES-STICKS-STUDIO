import React from 'react';
import {Composition} from 'remotion';
import {YounesIntro} from './YounesIntro';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="YounesIntro"
      component={YounesIntro}
      durationInFrames={150}
      fps={30}
      width={1920}
      height={1080}
    />
  </>
);
