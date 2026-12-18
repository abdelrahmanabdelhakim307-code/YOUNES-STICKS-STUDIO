import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

const LIME = '#9ED928';
const DARK = '#181818';

export const YounesIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const titleOpacity = interpolate(frame, [12, 34], [0, 1], {extrapolateRight: 'clamp'});
  const titleY = interpolate(frame, [12, 34], [48, 0], {extrapolateRight: 'clamp'});
  const sweepX = interpolate(frame, [0, 70], [-700, 2100], {extrapolateRight: 'clamp'});
  const pulse = 0.55 + Math.sin(frame / 8) * 0.12;

  return (
    <AbsoluteFill style={{backgroundColor: DARK, color: '#fff', overflow: 'hidden', fontFamily: 'Arial, sans-serif'}}>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 48%, #26351a 0%, #181818 58%, #101010 100%)'}} />
      <div style={{position: 'absolute', width: 1200, height: 520, left: 360, top: 285, border: '3px solid rgba(158,217,40,.22)', borderRadius: 48, transform: 'rotate(-8deg)'}} />
      <div style={{position: 'absolute', width: 1500, height: 170, left: sweepX, top: 465, background: LIME, opacity: 0.13, filter: 'blur(35px)', transform: 'rotate(-13deg)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
        <div style={{fontSize: 34, fontWeight: 800, letterSpacing: 12, color: LIME, opacity: titleOpacity}}>WELCOME TO</div>
        <div style={{fontSize: 150, fontWeight: 1000, letterSpacing: -7, lineHeight: 1.05, opacity: titleOpacity, transform: `translateY(${titleY}px)`, textShadow: `0 0 28px rgba(158,217,40,${pulse})`}}>YOUNES</div>
        <div style={{fontSize: 66, fontWeight: 900, letterSpacing: 22, color: LIME, opacity: titleOpacity}}>STICKS</div>
        <div style={{width: 520, height: 8, marginTop: 38, background: LIME, borderRadius: 20, opacity: titleOpacity, boxShadow: '0 0 32px rgba(158,217,40,.75)'}} />
      </div>
      <div style={{position: 'absolute', bottom: 64, width: '100%', textAlign: 'center', color: 'rgba(255,255,255,.48)', fontSize: 20, letterSpacing: 7}}>OFFICIAL MOTION GRAPHICS TEMPLATE</div>
    </AbsoluteFill>
  );
};
