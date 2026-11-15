import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:googleapis_auth/auth_io.dart';

class FCMSenderService {
  static const String _scopes = 'https://www.googleapis.com/auth/firebase.messaging';
  
  // Your Service Account JSON details
  final Map<String, dynamic> _serviceAccountJson = {
    "type": "service_account",
    "project_id": "dryclean-flutter-app",
    "private_key_id": "518e2ced95321df0593858fdb829e0250903a0b9",
    "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCw7bjUg3kuN7ZR\nUqY5nHUPLEAsM12DjFG3rOaE6ZEsDhSUml7Hv9Py8OCfvc5agnsQQaDitwUsCwnP\n/TIgLCv/tXV8iCbKgXOVAh7OG1iHWyUtiLKqqVlI6eBGMogbTAaHtvVuJ4em0pyH\nNxgvtoNcO7x3zj3t98O++sfvU6w3iS9qFz5DMzpOKC/2JQXtfFiukfRf4i255qBV\nOt5aUtr8jn3i/EQ4fQH1rW3YmiO2j6P02EnpBfF0yy6/IMjuG1qTEFclUSIo8EyQ\nvqqHiGOQkhh2zRlxfAwxrcg19Kaz7gJLvDSWK/4lhKp4p8PVCRH2AW+C6RT9kTm1\n8Jjq+62jAgMBAAECggEAMekFnFFwRFTsBfnaMWNM9FhHzBA7X4ocXUOVjcXzsWlR\nbfA0L4YSLLS9sOJSzV6Eh7vzvjDh8SA2BunGk6PST6KpP1WLF9I3wD+mX/7/1MMl\n9DfdKt519Ocg4LyNf6HNL8ixaH8XObys8knc9Uy3trOVQXi5KKGdowjMkNtaOBnv\nZhahh9RdN2DF3D+npWbXPCAEEmHjrSkOtIZauESIqk5/6a8Dt2+uuVqArNGgh8Ok\loQ9MfrkrQhPmATqu1BieHhtoRKHw18IQn43qvQ4Dj53qx+tjwwCGKFNBmG1WrfL\nNZ+2UujCO7AT8ADayxtVQuENUkRz6lzd+FNHQDJfPQKBgQDWVibnMG5pKnTjP5Ic\nxhVXpgK15oS2iuhAuw8ga2OXjSzI1AMdrOKuI6skVnSMyzPQgXAM9gMn+8EWtv8O\ntPZ8OqZ4GgLLFF2yfie0yqXrdKpQLQTy4WOoBG2vwkooD40HM4157MfnmYNcqsto\nn4U3vXVZk5ny74GXkbtwlGow3wKBgQDTUhIeY++DnpgprCymk2kgsEe8Adm6vkuG\nYxfDkwqHi3KZCUFfOsAfAbPUG4AVQXjUur5PLtfoMZ9p0M4dVpaloReKmNfIYup+\nvq0OzINFA2xZhfM0ubZLukWJCnOoEu0EvXwIJh5RJ+gGLawhG1QIcJwzd2jNngbEPMv8sTCHvQKBgH6Dw9ra/5Eb+nrY30oUsixWVWtBcjy9qXHr+HXOba7bKgAxBNXT\nYsofS7nbPliM6Ty96oH8BMjpFYRu6AaqUoPpqrFhyRxOHTBqvs08gMuGxbElobIr\n0EMwuf3w1QzogPorN+ssFKNkPeHI/t/2qQ/JySbitRBsxzXMU7OUJ0pJAoGBAJ+5\n6PgPkXpq5ZiaCyXdRhjvJUl2HJyKOYvaWpv5CHxrarNBy6evQIgvQT2Ri76FPk+M\n10wCnC9lUpkouqJyUGvg12prHK7aFWS3uxb0fkQr0jnYhXvU43VZ1jU/MSxZIc3z\na0y9gyzUfQwueWyMu3elpmtAVncUewjY61aUl5oBAoGAaarY9hZFvHmkSbPFl5+n\nIHgL5ZXgX3gUFolkxnlIWkNLTdsk3oATwyeMxf//q8MP8xTbNJozKTA6OROJsQkT\njzLkeGPZMKKzsGseELYAl7n37kEszMA0PYYaE8mSljtRMqYMnW8dqbk1e39LtWp5\n9LZLq33IDRWQ12bbu0S2B+o=\n-----END PRIVATE KEY-----\n",
    "client_email": "firebase-adminsdk-fbsvc@dryclean-flutter-app.iam.gserviceaccount.com",
    "client_id": "103293166553107931346",
    "auth_uri": "https://accounts.google.com/o/oauth2/auth",
    "token_uri": "https://oauth2.googleapis.com/token",
    "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
    "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-fbsvc%40dryclean-flutter-app.iam.gserviceaccount.com",
    "universe_domain": "googleapis.com"
  };

  Future<String> _getAccessToken() async {
    final accountCredentials = ServiceAccountCredentials.fromJson(_serviceAccountJson);
    final client = await clientViaServiceAccount(accountCredentials, [_scopes]);
    final accessToken = client.credentials.accessToken.data;
    client.close();
    return accessToken;
  }

  Future<Map<String, dynamic>> sendNotification({
    required String title,
    required String body,
    String? topic,
    String? token,
    Map<String, dynamic>? data,
  }) async {
    try {
      final String accessToken = await _getAccessToken();
      final String projectId = _serviceAccountJson['project_id']!;
      final String url = 'https://fcm.googleapis.com/v1/projects/$projectId/messages:send';

      final Map<String, dynamic> message = {
        'notification': {
          'title': title,
          'body': body,
        },
        'android': {
          'notification': {
            'channel_id': 'high_importance_channel',
          },
        },
      };

      if (data != null) {
        message['data'] = data.map((k, v) => MapEntry(k, v.toString()));
      }

      if (token != null && token.isNotEmpty) {
        message['token'] = token;
      } else {
        message['topic'] = topic ?? 'offers';
      }

      print('FCMSenderService: Project ID: $projectId');
      print('FCMSenderService: Target Token: $token');

      final response = await http.post(
        Uri.parse(url),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer $accessToken',
        },
        body: jsonEncode({'message': message}),
      );

      print('FCMSenderService: Response StatusCode: ${response.statusCode}');
      print('FCMSenderService: Response Body: ${response.body}');

      if (response.statusCode == 200) {
        print('FCM Notification sent successfully');
        return {'success': true, 'unregistered': false};
      } else {
        print('Failed to send FCM notification: ${response.body}');
        
        bool isUnregistered = false;
        try {
          final errorBody = jsonDecode(response.body);
          if (errorBody['error'] != null && errorBody['error']['details'] != null) {
            final details = errorBody['error']['details'] as List;
            isUnregistered = details.any((d) => d['errorCode'] == 'UNREGISTERED');
          }
        } catch (_) {}

        return {
          'success': false, 
          'unregistered': isUnregistered,
          'error': response.body
        };
      }
    } catch (e) {
      print('Error sending FCM notification: $e');
      return {'success': false, 'unregistered': false, 'error': e.toString()};
    }
  }
}
