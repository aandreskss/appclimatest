import { useMemo, useEffect, useState } from 'react'
import './WeatherScene.css'

export function getSceneCategory(code) {
  const c = parseInt(code)
  if (c === 113) return 'sunny'
  if (c === 116) return 'partly-cloudy'
  if (c === 119 || c === 122) return 'cloudy'
  if (c === 143 || c === 248 || c === 260) return 'foggy'
  if ([200, 386, 389, 392, 395].includes(c)) return 'storm'
  if ((c >= 293 && c <= 359) || (c >= 299 && c <= 308)) return 'rain'
  if (c >= 176 && c <= 185) return 'drizzle'
  if (c >= 263 && c <= 284) return 'drizzle'
  return 'cloudy'
}

const SKY = {
  'sunny':         ['#0d6ebd', '#4aa8e8', '#b8d8f0'],
  'partly-cloudy': ['#1a6faa', '#5599cc', '#a0c8e8'],
  'cloudy':        ['#4a5a6a', '#6a7a8a', '#9aaaba'],
  'foggy':         ['#7a8a9a', '#aabaca', '#ccd8e0'],
  'drizzle':       ['#3a4a5a', '#5a6a7a', '#8a9aaa'],
  'rain':          ['#2a3848', '#445566', '#7a8898'],
  'storm':         ['#121820', '#1e2830', '#2a3840'],
}

// ── Rain ──────────────────────────────────────────────────────────────────────
function RainEffect({ count }) {
  const drops = useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: -(Math.random() * 2),
      dur: 0.45 + Math.random() * 0.35,
      h: 12 + Math.random() * 14,
      op: 0.35 + Math.random() * 0.55,
    })),
  [count])

  return (
    <div className="rain-layer">
      {drops.map(d => (
        <div
          key={d.id}
          className="rain-drop"
          style={{
            left: `${d.left}%`,
            height: `${d.h}px`,
            opacity: d.op,
            animationDuration: `${d.dur}s`,
            animationDelay: `${d.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

// ── Sun ───────────────────────────────────────────────────────────────────────
function Sun() {
  return (
    <div className="sun">
      <div className="sun-halo" />
      <div className="sun-core" />
      <div className="sun-rays">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="sun-ray" style={{ transform: `rotate(${i * 30}deg) translateY(-42px)` }} />
        ))}
      </div>
    </div>
  )
}

// ── Cloud ─────────────────────────────────────────────────────────────────────
function Cloud({ top, speed, delay, opacity = 0.88, dark = false }) {
  return (
    <div
      className={`cloud ${dark ? 'cloud-dark' : ''}`}
      style={{ top, animationDuration: `${speed}s`, animationDelay: `${delay}s`, opacity }}
    >
      <div className="c-body" />
      <div className="c-b1" />
      <div className="c-b2" />
    </div>
  )
}

// ── Buildings silhouette ──────────────────────────────────────────────────────
function Buildings({ dark }) {
  const fill = dark ? '#0a0e14' : '#0f1528'
  return (
    <svg className="scene-buildings" viewBox="0 0 1200 140" preserveAspectRatio="xMidYMax slice">
      <rect x="0"   y="80"  width="55"  height="60"  fill={fill} />
      <rect x="10"  y="65"  width="20"  height="15"  fill={fill} />   {/* antenna */}
      <rect x="60"  y="50"  width="75"  height="90"  fill={fill} />
      <rect x="85"  y="40"  width="15"  height="12"  fill={fill} />
      <rect x="140" y="70"  width="50"  height="70"  fill={fill} />
      <rect x="195" y="30"  width="90"  height="110" fill={fill} />
      <rect x="225" y="20"  width="18"  height="12"  fill={fill} />
      <rect x="290" y="60"  width="60"  height="80"  fill={fill} />
      <rect x="355" y="45"  width="80"  height="95"  fill={fill} />
      <rect x="380" y="35"  width="20"  height="12"  fill={fill} />
      <rect x="440" y="75"  width="55"  height="65"  fill={fill} />
      <rect x="500" y="55"  width="70"  height="85"  fill={fill} />
      <rect x="520" y="40"  width="15"  height="17"  fill={fill} />
      <rect x="575" y="35"  width="95"  height="105" fill={fill} />
      <rect x="610" y="22"  width="20"  height="15"  fill={fill} />
      <rect x="675" y="65"  width="55"  height="75"  fill={fill} />
      <rect x="735" y="50"  width="70"  height="90"  fill={fill} />
      <rect x="755" y="38"  width="16"  height="14"  fill={fill} />
      <rect x="810" y="40"  width="80"  height="100" fill={fill} />
      <rect x="840" y="28"  width="22"  height="14"  fill={fill} />
      <rect x="895" y="70"  width="50"  height="70"  fill={fill} />
      <rect x="950" y="55"  width="65"  height="85"  fill={fill} />
      <rect x="1020" y="45" width="75" height="95"  fill={fill} />
      <rect x="1050" y="32" width="18" height="15"  fill={fill} />
      <rect x="1100" y="70" width="55" height="70"  fill={fill} />
      <rect x="1155" y="60" width="45" height="80"  fill={fill} />
      {/* Windows */}
      {[
        [70,60],[80,60],[70,75],[80,75],
        [205,45],[220,45],[205,60],[220,60],[205,75],[220,75],
        [365,55],[380,55],[365,70],[380,70],
        [510,65],[525,65],[510,80],[525,80],
        [585,45],[600,45],[615,45],[585,60],[600,60],[615,60],
        [745,60],[760,60],[745,75],[760,75],
        [820,50],[835,50],[820,65],[835,65],[820,80],[835,80],
        [960,65],[975,65],[960,80],[975,80],
        [1030,55],[1045,55],[1060,55],[1030,70],[1045,70],[1060,70],
      ].map(([wx, wy], i) => (
        <rect key={i} x={wx} y={wy} width="8" height="7"
          fill={dark ? 'rgba(255,200,80,0.5)' : 'rgba(180,220,255,0.4)'} />
      ))}
    </svg>
  )
}

// ── Stick People ──────────────────────────────────────────────────────────────
function StickPerson({ color, behavior, delay, duration, flipped, yOffset = 0 }) {
  const scale = behavior === 'kid' ? 0.78 : behavior === 'tall' ? 1.12 : 1
  const containerClass = [
    'person',
    `person-${behavior}`,
    flipped ? 'person-flipped' : '',
  ].join(' ')

  return (
    <div
      className={containerClass}
      style={{
        '--delay': `${delay}s`,
        '--duration': `${duration}s`,
        '--scale': scale,
        bottom: `${yOffset}px`,
      }}
    >
      <svg
        width="40"
        height="58"
        viewBox="0 0 40 58"
        style={{ transform: `scale(${scale})`, transformOrigin: 'bottom center' }}
      >
        {/* Head */}
        <circle cx="20" cy="8" r="7" fill={color} />

        {/* Body */}
        <line x1="20" y1="15" x2="20" y2="33"
          stroke={color} strokeWidth="2.8" strokeLinecap="round" />

        {/* Arms – umbrella variant */}
        {behavior === 'umbrella' ? (
          <>
            {/* Arm up holding umbrella */}
            <line x1="20" y1="19" x2="10" y2="9"
              stroke={color} strokeWidth="2.2" strokeLinecap="round" />
            {/* Arm down */}
            <line x1="20" y1="19" x2="31" y2="27"
              stroke={color} strokeWidth="2.2" strokeLinecap="round" />
            {/* Umbrella canopy */}
            <path d="M 4 9 Q 10 0 20 0 Q 30 0 36 9 Z"
              fill="#9f7aea" opacity="0.92" />
            {/* Umbrella pole */}
            <line x1="20" y1="0" x2="10" y2="9"
              stroke="#7c3aed" strokeWidth="1.4" strokeLinecap="round" />
          </>
        ) : behavior === 'sunbather' ? (
          /* Arms spread lying down */
          <>
            <line x1="20" y1="22" x2="6" y2="17"
              stroke={color} strokeWidth="2.2" strokeLinecap="round" />
            <line x1="20" y1="22" x2="34" y2="17"
              stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          </>
        ) : behavior === 'fanning' ? (
          /* One arm raised fanning */
          <>
            <g className="arm-fan">
              <line x1="20" y1="19" x2="10" y2="11"
                stroke={color} strokeWidth="2.2" strokeLinecap="round" />
              {/* Fan (hand) */}
              <path d="M 6 8 Q 9 4 12 8 Q 10 12 6 8 Z" fill={color} opacity="0.7" />
            </g>
            <line x1="20" y1="19" x2="30" y2="27"
              stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          </>
        ) : (
          /* Normal arms */
          <>
            <g className="arm-l">
              <line x1="20" y1="19" x2="9" y2="28"
                stroke={color} strokeWidth="2.2" strokeLinecap="round" />
            </g>
            <g className="arm-r">
              <line x1="20" y1="19" x2="31" y2="28"
                stroke={color} strokeWidth="2.2" strokeLinecap="round" />
            </g>
          </>
        )}

        {/* Legs */}
        {behavior === 'sunbather' ? (
          /* Legs lying horizontal */
          <>
            <line x1="20" y1="33" x2="8" y2="52"
              stroke={color} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="20" y1="33" x2="32" y2="52"
              stroke={color} strokeWidth="2.8" strokeLinecap="round" />
          </>
        ) : (
          <>
            <g className="leg-l">
              <line x1="20" y1="33" x2="12" y2="54"
                stroke={color} strokeWidth="2.8" strokeLinecap="round" />
            </g>
            <g className="leg-r">
              <line x1="20" y1="33" x2="28" y2="54"
                stroke={color} strokeWidth="2.8" strokeLinecap="round" />
            </g>
          </>
        )}
      </svg>
    </div>
  )
}

// ── Scene ─────────────────────────────────────────────────────────────────────
export default function WeatherScene({ city }) {
  const [flash, setFlash] = useState(false)

  const cat = city ? getSceneCategory(city.code) : 'sunny'
  const isStorm  = cat === 'storm'
  const isRain   = cat === 'rain'
  const isDrizzle = cat === 'drizzle'
  const isSunny  = cat === 'sunny'
  const isPartly = cat === 'partly-cloudy'
  const isHot    = city && parseFloat(city.temp) >= 30
  const isDark   = isStorm || isRain

  // Lightning
  useEffect(() => {
    if (!isStorm) return
    let timer
    function schedule() {
      const gap = 2500 + Math.random() * 5000
      timer = setTimeout(() => {
        setFlash(true)
        setTimeout(() => { setFlash(false); schedule() }, 120)
      }, gap)
    }
    schedule()
    return () => clearTimeout(timer)
  }, [isStorm])

  // People configuration per weather
  const people = useMemo(() => {
    if (isStorm) return [
      { color: '#00d4ff', behavior: 'run',    delay: 0,    dur: 3.2,  flip: false },
      { color: '#f59e0b', behavior: 'run',    delay: -1.2, dur: 2.8,  flip: false },
      { color: '#ec4899', behavior: 'run',    delay: -2.5, dur: 3.6,  flip: true  },
      { color: '#7c3aed', behavior: 'run',    delay: -0.6, dur: 3.0,  flip: true  },
      { color: '#34d399', behavior: 'run',    delay: -1.8, dur: 2.6,  flip: false },
    ]
    if (isRain) return [
      { color: '#7c3aed', behavior: 'umbrella', delay: 0,    dur: 7,    flip: false },
      { color: '#00d4ff', behavior: 'run',      delay: -2.5, dur: 4.5,  flip: false },
      { color: '#f59e0b', behavior: 'umbrella', delay: -4,   dur: 8,    flip: true  },
      { color: '#ec4899', behavior: 'run',      delay: -1.2, dur: 4.0,  flip: true  },
      { color: '#34d399', behavior: 'walk',     delay: -5.5, dur: 9,    flip: false },
    ]
    if (isDrizzle) return [
      { color: '#7c3aed', behavior: 'umbrella', delay: 0,    dur: 8,    flip: false },
      { color: '#00d4ff', behavior: 'walk',     delay: -3,   dur: 7.5,  flip: false },
      { color: '#f59e0b', behavior: 'umbrella', delay: -5,   dur: 9,    flip: true  },
      { color: '#ec4899', behavior: 'walk',     delay: -1.5, dur: 7,    flip: true  },
      { color: '#34d399', behavior: 'walk',     delay: -6.5, dur: 8.5,  flip: false },
    ]
    if (isSunny && isHot) return [
      { color: '#00d4ff', behavior: 'fanning',   delay: 0,    dur: 9,    flip: false },
      { color: '#ec4899', behavior: 'kid',        delay: -2,   dur: 6.5,  flip: false },
      { color: '#f97316', behavior: 'sunbather',  delay: -4,   dur: 0,    flip: false, yOff: 14 },
      { color: '#34d399', behavior: 'fanning',    delay: -3,   dur: 8,    flip: true  },
      { color: '#7c3aed', behavior: 'walk',       delay: -6,   dur: 10,   flip: false },
    ]
    if (isSunny) return [
      { color: '#00d4ff', behavior: 'walk',       delay: 0,    dur: 8,    flip: false },
      { color: '#ec4899', behavior: 'kid',         delay: -2,   dur: 6,    flip: false },
      { color: '#f97316', behavior: 'sunbather',   delay: -3,   dur: 0,    flip: false, yOff: 14 },
      { color: '#34d399', behavior: 'kid',         delay: -4.5, dur: 5.5,  flip: true  },
      { color: '#7c3aed', behavior: 'walk',        delay: -6,   dur: 9,    flip: true  },
    ]
    if (isPartly) return [
      { color: '#00d4ff', behavior: 'walk',  delay: 0,    dur: 8,    flip: false },
      { color: '#ec4899', behavior: 'kid',   delay: -2,   dur: 6.5,  flip: false },
      { color: '#f59e0b', behavior: 'walk',  delay: -4,   dur: 9,    flip: true  },
      { color: '#34d399', behavior: 'walk',  delay: -6,   dur: 7.5,  flip: false },
      { color: '#7c3aed', behavior: 'walk',  delay: -1.5, dur: 10,   flip: true  },
    ]
    // cloudy / foggy
    return [
      { color: '#00d4ff', behavior: 'walk',  delay: 0,    dur: 10,   flip: false },
      { color: '#f59e0b', behavior: 'walk',  delay: -3,   dur: 9,    flip: true  },
      { color: '#ec4899', behavior: 'walk',  delay: -6,   dur: 11,   flip: false },
      { color: '#34d399', behavior: 'walk',  delay: -1.5, dur: 10.5, flip: true  },
      { color: '#7c3aed', behavior: 'walk',  delay: -8,   dur: 12,   flip: false },
    ]
  }, [cat, isHot])

  const sky = SKY[cat] || SKY['cloudy']

  return (
    <div
      className={`weather-scene scene-${cat}`}
      style={{ background: `linear-gradient(180deg, ${sky[0]} 0%, ${sky[1]} 55%, ${sky[2]} 100%)` }}
    >
      {/* Lightning */}
      {isStorm && <div className={`scene-flash ${flash ? 'active' : ''}`} />}

      {/* Sun */}
      {(isSunny || isPartly) && <Sun />}

      {/* Clouds */}
      <Cloud top={18}  speed={22}  delay={0}   dark={isDark} />
      <Cloud top={32}  speed={30}  delay={-10} dark={isDark} opacity={isDark ? 0.95 : 0.75} />
      {!isSunny && (
        <Cloud top={12} speed={26} delay={-18} dark={isDark} opacity={isDark ? 0.9 : 0.65} />
      )}

      {/* Rain */}
      {(isRain || isStorm) && <RainEffect count={isStorm ? 110 : 75} />}
      {isDrizzle && <RainEffect count={40} />}

      {/* Fog */}
      {cat === 'foggy' && <div className="fog-layer" />}

      {/* Buildings */}
      <Buildings dark={isDark} />

      {/* Ground */}
      <div className="scene-ground" />

      {/* People */}
      <div className="scene-people-layer">
        {people.map((p, i) => (
          <StickPerson
            key={i}
            color={p.color}
            behavior={p.behavior}
            delay={p.delay}
            duration={p.dur}
            flipped={p.flip}
            yOffset={p.yOff ?? 0}
          />
        ))}
      </div>

      {/* Label */}
      {city && (
        <div className="scene-info">
          <span className="scene-city-name">📍 {city.name}</span>
          <span className="scene-city-temp">{Math.round(city.temp)}°C · {city.desc}</span>
        </div>
      )}
    </div>
  )
}
