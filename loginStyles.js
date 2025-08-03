import { StyleSheet, Dimensions, Platform } from 'react-native';
const { width } = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E6F4EA',
    justifyContent: 'center',    // 화면 정중앙 수직 정렬
    alignItems: 'center',        // 화면 정중앙 수평 정렬
  },
  loginContainer: {
    width: width - 60,           // 좌우 여백 30px씩
    alignItems: 'center',        // 내부 아이템 가운데 정렬
    paddingVertical: 20,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 12,
  },
  tagline: {
    fontSize: 16,
    color: '#2E5B2E',
    marginBottom: 24,
    textAlign: 'center',
  },
  inputBox: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    backgroundColor: '#FFF',
    marginBottom: 16,
    paddingHorizontal: 12,
    height: 48,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  eyeButton: {
    padding: 4,
  },
  loginButton: {
    width: '100%',
    height: 48,
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
  },
  loginButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linkText: {
    fontSize: 12,
    color: '#555',
    marginHorizontal: 4,
  },
  separator: {
    fontSize: 12,
    color: '#999',
  },
});
