import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  CalendarDays,
  CloudSun,
  Droplets,
  Globe2,
  Lightbulb,
  MapPin,
  MapPinned,
  RefreshCw,
  Search,
  Sun,
  Thermometer,
  Wind
} from 'lucide-react';

import '../styles/main.css';
import '../styles/dashboard.css';
import { mountNav } from '../js/components/nav.js';
import { initNav } from '../js/nav.js';
import { initTranslation } from '../js/translate.js';
import { initThemeToggle, initNavScroll, showToast } from '../js/ui.js';
import {
  loadHomeWeather,
  fetchWeatherAndForecast,
  fetchWeatherByCityAndForecast,
  getLocationName,
  setLocationName,
  initCapitalsSearch,
  initWeatherLanguageSync
} from '../js/weather.js';
import { randomFunFact } from '../js/utils.js';

mountNav({ active: 'home', showTheme: true });

const forecasts = [
  { id: 'now', label: 'Now' },
  { id: 'hourly', label: '24-hour' },
  { id: 'daily', label: '5-day' }
];

function Dashboard() {
  const [activeForecast, setActiveForecast] = useState('now');
  const [funFact, setFunFact] = useState(randomFunFact);
  const reduceMotion = useReducedMotion();
  const entrance = reduceMotion ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 } };

  useEffect(() => {
    document.body.classList.add('weather-dashboard');
    initNav();
    initTranslation();
    initThemeToggle();
    initNavScroll();
    initCapitalsSearch();
    initWeatherLanguageSync();
    loadHomeWeather();

    return () => document.body.classList.remove('weather-dashboard');
  }, []);

  function refreshWeather() {
    if (!navigator.geolocation) {
      setLocationName('Terengganu');
      fetchWeatherByCityAndForecast('Terengganu');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        getLocationName(coords.latitude, coords.longitude, setLocationName);
        fetchWeatherAndForecast(coords.latitude, coords.longitude);
      },
      (error) => {
        showToast(error.message || 'Unable to access your location.', 'error');
      },
      { timeout: 10000, maximumAge: 300000 }
    );
  }

  return (
    <main className="dashboard-shell">
      <header className="dashboard-heading">
        <div>
          <p className="dashboard-eyebrow"><span className="status-dot" /><span className="translatable">LIVE CONDITIONS</span></p>
          <h1 className="translatable">Weather, at a glance.</h1>
          <p className="dashboard-subtitle translatable">A little clarity for whatever today brings.</p>
        </div>
        <div className="dashboard-date"><CalendarDays size={17} /><span>{new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())}</span></div>
      </header>

      <div className="dashboard-grid">
        <div className="dashboard-main-column">
          <motion.section className="current-weather-card" {...entrance} transition={{ duration: 0.45 }}>
            <div className="weather-card-topline">
              <div className="weather-place"><MapPin size={16} /><span id="locationName" className="translatable">Finding your location...</span></div>
              <button className="weather-refresh" id="refreshWeatherBtn" type="button" onClick={refreshWeather} aria-label="Refresh weather" title="Refresh weather">
                <RefreshCw size={17} />
              </button>
            </div>
            <div className="current-weather-content">
              <div>
                <div id="weatherTemp" className="current-temperature translatable" aria-live="polite">--</div>
                <p id="weatherMain" className="current-condition translatable">Getting the latest forecast</p>
                <p id="weatherDate" className="current-updated translatable">Updated just now</p>
              </div>
              <div id="animatedWeatherIcon" className="current-weather-icon" aria-hidden="true"><CloudSun size={76} strokeWidth={1.25} /></div>
            </div>
            <figure className="weather-gif" id="weatherGif" hidden>
              <img id="weatherGifImg" alt="" loading="lazy" decoding="async" />
              <figcaption><a href="https://giphy.com/" target="_blank" rel="noopener noreferrer">Powered by GIPHY</a></figcaption>
            </figure>
          </motion.section>

          <motion.section className="dashboard-card forecast-card" {...entrance} transition={{ duration: 0.45, delay: 0.08 }}>
            <div className="section-heading">
              <div><p className="dashboard-eyebrow translatable">YOUR FORECAST</p><h2 className="translatable">Plan your day</h2></div>
              <div className="forecast-tabs" role="tablist" aria-label="Forecast period">
                {forecasts.map(({ id, label }) => (
                  <button
                    className={`forecast-tab translatable${activeForecast === id ? ' active' : ''}`}
                    id={`${id}-tab`}
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={activeForecast === id}
                    aria-controls={id}
                    onClick={() => setActiveForecast(id)}
                  >{label}</button>
                ))}
              </div>
            </div>
            <div className="forecast-content">
              <div className="tab-pane" id="now" role="tabpanel" aria-labelledby="now-tab" hidden={activeForecast !== 'now'}>
                <div className="weather-metrics">
                  <div className="weather-metric"><span className="metric-icon"><Thermometer size={18} /></span><span className="metric-copy"><span className="translatable">Feels like</span><strong id="realFeel">--</strong></span></div>
                  <div className="weather-metric"><span className="metric-icon"><Wind size={18} /></span><span className="metric-copy"><span className="translatable">Wind speed</span><strong id="windSpeed">--</strong></span></div>
                  <div className="weather-metric"><span className="metric-icon"><Droplets size={18} /></span><span className="metric-copy"><span className="translatable">Chance of rain</span><strong id="rainChance">--</strong></span></div>
                  <div className="weather-metric now-stat-row"><span className="metric-icon"><Sun size={18} /></span><span className="metric-copy"><span className="translatable">UV index</span><strong id="uvIndex">--</strong></span></div>
                </div>
              </div>
              <div className="tab-pane" id="hourly" role="tabpanel" aria-labelledby="hourly-tab" hidden={activeForecast !== 'hourly'}>
                <div id="hourlyForecast" className="hourly-scroll"><p className="forecast-placeholder">Hourly conditions will appear here.</p></div>
              </div>
              <div className="tab-pane" id="daily" role="tabpanel" aria-labelledby="daily-tab" hidden={activeForecast !== 'daily'}>
                <div id="forecastIcons" className="daily-forecast"><p className="forecast-placeholder">Your five-day forecast will appear here.</p></div>
              </div>
            </div>
          </motion.section>

          <section className="dashboard-card alert-card" id="weatherAlertCard" hidden>
            <div className="alert-heading"><Sun size={18} /><h2 className="translatable">Weather advisory</h2></div>
            <div id="weatherAlertContent" />
          </section>
        </div>

        <aside className="dashboard-side-column">
          <motion.button
            type="button"
            className="dashboard-card fun-fact-card"
            {...entrance}
            transition={{ duration: 0.45, delay: 0.12 }}
            onClick={() => setFunFact(randomFunFact())}
            aria-label="Show another weather fact"
          >
            <span className="fact-icon"><Lightbulb size={20} /></span>
            <span className="fact-copy"><span className="dashboard-eyebrow translatable">A QUICK WEATHER FACT</span><span id="funFactText">{funFact}</span></span>
            <ArrowUpRight className="fact-arrow" size={18} />
          </motion.button>

          <motion.section className="dashboard-card capitals-card" {...entrance} transition={{ duration: 0.45, delay: 0.18 }}>
            <div className="section-heading capitals-heading">
              <div className="capitals-title"><span className="globe-icon"><Globe2 size={19} /></span><div><p className="dashboard-eyebrow translatable">AROUND THE WORLD</p><h2 className="translatable">Capital cities</h2></div></div>
              <span id="capitalsCount" className="capitals-count" />
            </div>
            <label className="capital-search-wrap" htmlFor="capitalSearch">
              <Search size={17} />
              <input type="search" id="capitalSearch" className="capitals-search" placeholder="Search a city or country" />
            </label>
            <div id="nearbyPlaces" className="capital-results" aria-live="polite" />
            <a className="map-discover-link" href="/map.html"><span><MapPinned size={17} /><span className="translatable">Explore the weather map</span></span><ArrowUpRight size={17} /></a>
          </motion.section>
        </aside>
      </div>
    </main>
  );
}

createRoot(document.getElementById('app')).render(<Dashboard />);
