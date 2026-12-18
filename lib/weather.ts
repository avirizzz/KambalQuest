import { useMemo } from "react";
import useSWR from "swr";
import { buildHexes, clamp, needGeo, windChill } from "./need";

const [lat, lon] = [28.6139, 77.209];
const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,apparent_temperature,visibility&timezone=Asia%2FKolkata`;
const airUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi`;

const sample = { temp: 8.2, wind: 11, feels: 6, vis: 450, aqi: 310 };
const getJson = (url: string) => fetch(url).then((r) => r.json());
const poll = { refreshInterval: 600_000, revalidateOnFocus: false };

export function useConditions() {
  const weather = useSWR(weatherUrl, getJson, poll).data?.current;
  const air = useSWR(airUrl, getJson, poll).data?.current;

  const temp: number = weather?.temperature_2m ?? sample.temp;
  const wind: number = weather?.wind_speed_10m ?? sample.wind;
  const feels: number = weather?.apparent_temperature ?? sample.feels;
  const vis: number = weather?.visibility ?? sample.vis;
  const aqi: number = air?.us_aqi ?? sample.aqi;

  return {
    live: Boolean(weather && air),
    temp,
    wind,
    feels,
    vis,
    aqi,
    chill: windChill(temp, wind),
    fog: clamp(1 - vis / 2000),
  };
}

export function useHexes() {
  const { chill, aqi, fog } = useConditions();
  return useMemo(() => buildHexes({ chill, aqi, fog }), [chill, aqi, fog]);
}

export function useNeedGeo() {
  const { chill, aqi, fog } = useConditions();
  return useMemo(() => needGeo({ chill, aqi, fog }), [chill, aqi, fog]);
}
