import React from 'react';
import {
    ActivityIndicator,
    Button,
    Keyboard,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

export default function WeatherScreen() {
  const [city, setCity] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [weather, setWeather] = React.useState(null); // { temp, windspeed, timezone, name }

  const fetchWeatherForCity = async () => {
    // reset
    setError('');
    setWeather(null);

    const trimmed = city.trim();
    if (!trimmed) {
      setError('Vui lòng nhập tên thành phố.');
      return;
    }

    setLoading(true);
    Keyboard.dismiss();

    try {
      // 1) Geocoding: lấy lat/lon từ Open-Meteo geocoding API
      // API: https://geocoding-api.open-meteo.com/v1/search?name=<city>&count=1&language=vi&format=json
      const geocodeUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        trimmed
      )}&count=1&language=vi&format=json`;

      const geoResp = await fetch(geocodeUrl);
      if (!geoResp.ok) throw new Error('Lỗi khi gọi geocoding API.');
      const geoJson = await geoResp.json();

      if (!geoJson.results || geoJson.results.length === 0) {
        setError('Không tìm thấy thành phố. Vui lòng thử tên khác.');
        setLoading(false);
        return;
      }

      const place = geoJson.results[0];
      const { latitude, longitude, name, country } = place;

      // 2) Weather: lấy weather hiện tại từ Open-Meteo forecast API
      // Sử dụng endpoint current_weather=true
      // API: https://api.open-meteo.com/v1/forecast?latitude=...&longitude=...&current_weather=true
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`;
      const weatherResp = await fetch(weatherUrl);
      if (!weatherResp.ok) throw new Error('Lỗi khi gọi weather API.');
      const weatherJson = await weatherResp.json();

      if (!weatherJson.current_weather) {
        setError('Không lấy được thông tin thời tiết hiện tại.');
        setLoading(false);
        return;
      }

      const cw = weatherJson.current_weather;
      // current_weather contains temperature (°C) and windspeed (m/s) (Open-Meteo default)
      setWeather({
        temp: cw.temperature,
        windspeed: cw.windspeed,
        winddirection: cw.winddirection,
        time: cw.time,
        timezone: weatherJson.timezone ?? null,
        name: `${name}${country ? ', ' + country : ''}`,
      });
    } catch (err) {
      console.error(err);
      setError('Đã xảy ra lỗi. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>App Thời Tiết</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập tên thành phố (ví dụ: Hanoi)"
        value={city}
        onChangeText={setCity}
        returnKeyType="search"
      />

      <View style={styles.buttonWrap}>
        <Button title="Xem thời tiết" onPress={fetchWeatherForCity} />
      </View>

      {loading && (
        <View style={styles.loading}>
          <ActivityIndicator size="small" />
          <Text style={styles.loadingText}>Đang tải…</Text>
        </View>
      )}

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      {weather && (
        <View style={styles.result}>
          <Text style={styles.cityName}>{weather.name}</Text>
          <Text style={styles.row}>
            Nhiệt độ hiện tại: <Text style={styles.value}>{weather.temp} °C</Text>
          </Text>
          <Text style={styles.row}>
            Tốc độ gió: <Text style={styles.value}>{weather.windspeed} m/s</Text>
          </Text>
          <Text style={styles.small}>Cập nhật: {weather.time} {weather.timezone ? `(${weather.timezone})` : ''}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    justifyContent: 'flex-start',
    marginTop: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    height: 44,
    borderColor: '#bbb',
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  buttonWrap: {
    marginBottom: 16,
  },
  loading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  loadingText: {
    marginLeft: 8,
  },
  errorText: {
    color: '#b00020',
    marginBottom: 12,
  },
  result: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#fafafa',
  },
  cityName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  row: {
    fontSize: 16,
    marginBottom: 6,
  },
  value: {
    fontWeight: '700',
  },
  small: {
    marginTop: 8,
    color: '#666',
    fontSize: 12,
  },
});
