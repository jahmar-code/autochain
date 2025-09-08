- fix login bug
- coinbase controller commented out one below


Certainly! Integrating the Coinbase API into your Java Spring Boot application will allow users to connect their Coinbase accounts and enable your platform to access their wallet information and perform transactions on their behalf (with their permission). Below is a comprehensive guide to help you implement this integration.

---

## **Table of Contents**

1. [Prerequisites](#prerequisites)
2. [Understanding the Coinbase API](#understanding-the-coinbase-api)
3. [Setting Up Your Coinbase Application](#setting-up-your-coinbase-application)
4. [Implementing OAuth 2.0 Authentication](#implementing-oauth-20-authentication)
   - [OAuth 2.0 Flow Overview](#oauth-20-flow-overview)
   - [Step-by-Step Implementation](#step-by-step-implementation)
5. [Accessing Coinbase API Endpoints](#accessing-coinbase-api-endpoints)
6. [Storing and Refreshing Access Tokens](#storing-and-refreshing-access-tokens)
7. [Security Considerations](#security-considerations)
8. [Testing the Integration](#testing-the-integration)
9. [Additional Tips](#additional-tips)
10. [Next Steps](#next-steps)

---

## **Prerequisites**

- **Java Development Kit (JDK) 8 or higher**
- **Spring Boot Framework**
- **Maven or Gradle Build Tool**
- **PostgreSQL Database**
- **Coinbase Account** (for creating API credentials)
- **IDE**: IntelliJ IDEA, Eclipse, or your preferred IDE

---

## **1. Understanding the Coinbase API**

The Coinbase API allows developers to access and interact with Coinbase accounts, enabling functionalities such as reading account balances, transaction histories, and executing trades.

**Key Points:**

- **API Documentation:** [Coinbase API Reference](https://developers.coinbase.com/api/v2)
- **Authentication Method:** OAuth 2.0
- **Data Format:** JSON
- **HTTP Methods:** Standard RESTful methods (`GET`, `POST`, `PUT`, `DELETE`)

---

## **2. Setting Up Your Coinbase Application**

### **Create a Coinbase Developer Application**

1. **Log in to Coinbase:**

   - Go to [Coinbase Developers](https://developers.coinbase.com/)
   - Sign in with your Coinbase account.

2. **Create a New Application:**

   - Navigate to **My Apps**.
   - Click on **+ New OAuth2 Application**.

3. **Fill in Application Details:**

   - **Application Name:** Your application's name.
   - **Redirect URI:** URL where Coinbase will redirect after authentication (e.g., `http://localhost:8080/api/coinbase/callback`).
   - **Permissions:** Select the required permissions (e.g., `wallet:user:read`, `wallet:accounts:read`, `wallet:transactions:read`, `wallet:transactions:send`).
   - **Save the Application.**

4. **Obtain Client ID and Client Secret:**

   - After saving, you'll receive a **Client ID** and **Client Secret**.
   - **Store these securely**, preferably in environment variables or a secure configuration file.

---

## **3. Implementing OAuth 2.0 Authentication**

### **OAuth 2.0 Flow Overview**

1. **User Authorization:**

   - The user clicks "Connect to Coinbase" in your app.
   - They are redirected to Coinbase's authorization page.

2. **Authorization Grant:**

   - The user logs in to Coinbase and grants permissions.
   - Coinbase redirects back to your app with an authorization code.

3. **Access Token Request:**

   - Your app exchanges the authorization code for an access token.

4. **Access Protected Resources:**

   - Use the access token to make API calls on behalf of the user.

### **Step-by-Step Implementation**

#### **1. Add Dependencies**

Add the following dependencies to your `pom.xml`:

```xml
<dependencies>
    <!-- Existing dependencies -->
    <!-- Add the following -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-oauth2-client</artifactId>
    </dependency>
    <dependency>
        <groupId>com.squareup.okhttp3</groupId>
        <artifactId>okhttp</artifactId>
        <version>4.9.3</version>
    </dependency>
</dependencies>
```

#### **2. Configure Application Properties**

Add Coinbase OAuth configurations to your `application.properties`:

```properties
# Coinbase OAuth2 Configuration
coinbase.client.id=YOUR_COINBASE_CLIENT_ID
coinbase.client.secret=YOUR_COINBASE_CLIENT_SECRET
coinbase.redirect.uri=http://localhost:8080/api/coinbase/callback
coinbase.authorization.uri=https://www.coinbase.com/oauth/authorize
coinbase.token.uri=https://api.coinbase.com/oauth/token
coinbase.base.api.uri=https://api.coinbase.com/v2/
```

**Note:** Replace `YOUR_COINBASE_CLIENT_ID` and `YOUR_COINBASE_CLIENT_SECRET` with your actual credentials.

#### **3. Create a Controller for OAuth Flow**

```java
// src/main/java/com/yourapp/controller/CoinbaseController.java

package com.yourapp.controller;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.yourapp.model.User;
import com.yourapp.service.UserService;
import okhttp3.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;

@RestController
@RequestMapping("/api/coinbase")
public class CoinbaseController {

    @Value("${coinbase.client.id}")
    private String clientId;

    @Value("${coinbase.client.secret}")
    private String clientSecret;

    @Value("${coinbase.redirect.uri}")
    private String redirectUri;

    @Autowired
    private UserService userService;

    private OkHttpClient httpClient = new OkHttpClient();

    @GetMapping("/connect")
    public String connectToCoinbase() {
        String authorizationUrl = "https://www.coinbase.com/oauth/authorize" +
                "?response_type=code" +
                "&client_id=" + clientId +
                "&redirect_uri=" + redirectUri +
                "&scope=wallet:user:read,wallet:accounts:read,wallet:transactions:read,wallet:transactions:send";
        return "Redirect to: " + authorizationUrl;
    }

    @GetMapping("/callback")
    public String coinbaseCallback(@RequestParam("code") String code) throws IOException {
        // Exchange the authorization code for an access token
        RequestBody formBody = new FormBody.Builder()
                .add("grant_type", "authorization_code")
                .add("code", code)
                .add("client_id", clientId)
                .add("client_secret", clientSecret)
                .add("redirect_uri", redirectUri)
                .build();

        Request request = new Request.Builder()
                .url("https://api.coinbase.com/oauth/token")
                .post(formBody)
                .build();

        Response response = httpClient.newCall(request).execute();
        String responseBody = response.body().string();

        // Parse the access token from the response
        ObjectMapper mapper = new ObjectMapper();
        JsonNode jsonNode = mapper.readTree(responseBody);

        String accessToken = jsonNode.get("access_token").asText();
        String refreshToken = jsonNode.get("refresh_token").asText();
        int expiresIn = jsonNode.get("expires_in").asInt();

        // Save the tokens to the user's account
        // Assuming you have a method to get the current user
        User currentUser = userService.getCurrentUser();
        currentUser.setCoinbaseAccessToken(accessToken);
        currentUser.setCoinbaseRefreshToken(refreshToken);
        currentUser.setCoinbaseTokenExpiry(System.currentTimeMillis() + expiresIn * 1000);
        userService.updateUser(currentUser);

        return "Coinbase account connected successfully!";
    }
}
```

**Notes:**

- **OkHttpClient** is used for making HTTP requests.
- The `/connect` endpoint generates the Coinbase authorization URL.
- The `/callback` endpoint handles the redirect from Coinbase and exchanges the authorization code for access tokens.
- You need to implement `getCurrentUser()` and `updateUser()` methods in your `UserService`.

#### **4. Update User Entity to Store Tokens**

```java
// src/main/java/com/yourapp/model/User.java

package com.yourapp.model;

import javax.persistence.*;

@Entity
@Table(name = "users")
public class User {

    // Existing fields...

    private String coinbaseAccessToken;
    private String coinbaseRefreshToken;
    private Long coinbaseTokenExpiry;

    // Getters and Setters for new fields
    // ...
}
```

#### **5. Implement getCurrentUser() Method**

For simplicity, let's assume that you have a way to get the currently logged-in user. In a real application, you'd use Spring Security's authentication mechanisms.

```java
// src/main/java/com/yourapp/service/UserService.java

public User getCurrentUser() {
    // For MVP, return a test user or implement session management
    return userRepository.findByUsername("testuser");
}

public void updateUser(User user) {
    userRepository.save(user);
}
```

---

## **4. Accessing Coinbase API Endpoints**

Once you have the access token, you can make authenticated requests to the Coinbase API on behalf of the user.

### **Example: Get User's Accounts**

```java
public String getAccounts(User user) throws IOException {
    String accessToken = user.getCoinbaseAccessToken();

    Request request = new Request.Builder()
            .url("https://api.coinbase.com/v2/accounts")
            .addHeader("Authorization", "Bearer " + accessToken)
            .build();

    Response response = httpClient.newCall(request).execute();
    String responseBody = response.body().string();

    // Process the response as needed
    return responseBody;
}
```

### **Example: Send Cryptocurrency**

```java
public String sendCrypto(User user, String accountId, String toAddress, String amount, String currency) throws IOException {
    String accessToken = user.getCoinbaseAccessToken();

    MediaType JSON = MediaType.parse("application/json; charset=utf-8");
    String jsonBody = "{"
            + "\"type\": \"send\","
            + "\"to\": \"" + toAddress + "\","
            + "\"amount\": \"" + amount + "\","
            + "\"currency\": \"" + currency + "\""
            + "}";

    RequestBody body = RequestBody.create(JSON, jsonBody);

    Request request = new Request.Builder()
            .url("https://api.coinbase.com/v2/accounts/" + accountId + "/transactions")
            .addHeader("Authorization", "Bearer " + accessToken)
            .post(body)
            .build();

    Response response = httpClient.newCall(request).execute();
    String responseBody = response.body().string();

    // Process the response as needed
    return responseBody;
}
```

---

## **5. Storing and Refreshing Access Tokens**

### **Access Token Expiration**

- Access tokens expire after a certain period (usually 2 hours).
- You must use the **refresh token** to obtain a new access token when it expires.

### **Refreshing Access Tokens**

```java
public void refreshAccessToken(User user) throws IOException {
    String refreshToken = user.getCoinbaseRefreshToken();

    RequestBody formBody = new FormBody.Builder()
            .add("grant_type", "refresh_token")
            .add("refresh_token", refreshToken)
            .add("client_id", clientId)
            .add("client_secret", clientSecret)
            .build();

    Request request = new Request.Builder()
            .url("https://api.coinbase.com/oauth/token")
            .post(formBody)
            .build();

    Response response = httpClient.newCall(request).execute();
    String responseBody = response.body().string();

    ObjectMapper mapper = new ObjectMapper();
    JsonNode jsonNode = mapper.readTree(responseBody);

    String newAccessToken = jsonNode.get("access_token").asText();
    String newRefreshToken = jsonNode.get("refresh_token").asText();
    int expiresIn = jsonNode.get("expires_in").asInt();

    // Update tokens in the user object
    user.setCoinbaseAccessToken(newAccessToken);
    user.setCoinbaseRefreshToken(newRefreshToken);
    user.setCoinbaseTokenExpiry(System.currentTimeMillis() + expiresIn * 1000);
    userService.updateUser(user);
}
```

### **Token Management Best Practices**

- **Check Token Expiry:**

  Before making API calls, check if the access token has expired:

  ```java
  if (System.currentTimeMillis() > user.getCoinbaseTokenExpiry()) {
      refreshAccessToken(user);
  }
  ```

- **Store Tokens Securely:**

  - Encrypt tokens before storing them in the database.
  - Use Java's cryptography libraries or Spring Security's encryption utilities.

---

## **6. Security Considerations**

Even in an MVP, it's important to handle sensitive information securely.

### **Encrypting Access Tokens**

Use a symmetric encryption algorithm to encrypt tokens before storing them.

**Example using AES Encryption:**

```java
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import java.util.Base64;

public class EncryptionUtils {

    private static final String ALGORITHM = "AES";
    private static final byte[] KEY = "MySuperSecretKey".getBytes(); // Use a proper key in production

    public static String encrypt(String value) throws Exception {
        SecretKey key = new SecretKeySpec(KEY, ALGORITHM);
        Cipher cipher = Cipher.getInstance(ALGORITHM);
        cipher.init(Cipher.ENCRYPT_MODE, key);
        byte[] encryptedVal = cipher.doFinal(value.getBytes());
        return Base64.getEncoder().encodeToString(encryptedVal);
    }

    public static String decrypt(String encryptedValue) throws Exception {
        SecretKey key = new SecretKeySpec(KEY, ALGORITHM);
        Cipher cipher = Cipher.getInstance(ALGORITHM);
        cipher.init(Cipher.DECRYPT_MODE, key);
        byte[] decodedValue = Base64.getDecoder().decode(encryptedValue);
        byte[] decryptedVal = cipher.doFinal(decodedValue);
        return new String(decryptedVal);
    }
}
```

**Use in your service:**

```java
// When saving tokens
String encryptedAccessToken = EncryptionUtils.encrypt(accessToken);
user.setCoinbaseAccessToken(encryptedAccessToken);

// When retrieving tokens
String decryptedAccessToken = EncryptionUtils.decrypt(user.getCoinbaseAccessToken());
```

**Note:** Replace `MySuperSecretKey` with a securely generated key. In production, use a proper key management system.

---

## **7. Testing the Integration**

### **1. Run Your Application**

- Start your Spring Boot application on `localhost:8080`.

### **2. Simulate User Actions**

- **Connect to Coinbase:**
  - Access `http://localhost:8080/api/coinbase/connect`.
  - You'll receive a URL to redirect the user to Coinbase's authorization page.
  - In a real application, you would redirect the user automatically.

- **Authorize the Application:**
  - The user logs in to Coinbase and authorizes your application.
  - Coinbase redirects back to `http://localhost:8080/api/coinbase/callback?code=AUTH_CODE`.

- **Handle the Callback:**
  - The `coinbaseCallback` method exchanges the authorization code for access tokens.

### **3. Verify Access Tokens**

- Check your database to ensure that the tokens are stored (encrypted if implemented).

### **4. Test API Calls**

- Use the `getAccounts` method to retrieve the user's Coinbase accounts.
- Ensure that the data returned is correct.

---

## **8. Additional Tips**

### **1. Frontend Integration**

- Implement a "Connect to Coinbase" button on your Next.js frontend.
- Create an endpoint on your backend to initiate the OAuth flow and redirect the user.

**Example:**

```javascript
// In your Next.js component

const connectToCoinbase = () => {
  window.location.href = 'http://localhost:8080/api/coinbase/connect';
};

<button onClick={connectToCoinbase}>Connect to Coinbase</button>
```

### **2. Handling Redirects**

- After successful connection, redirect the user to a specific page or display a success message.

### **3. Error Handling**

- Implement proper error handling in your controller methods.
- Return meaningful HTTP status codes and messages.

### **4. Logging**

- Log important events, such as when a user connects their Coinbase account.
- Avoid logging sensitive information.

---

## **9. Next Steps**

### **1. Implement Automation Features**

- Now that you can access the user's Coinbase account, implement functionalities like:

  - **Automated Transactions:**
    - Use the access token to execute transactions based on user-defined rules.

  - **Monitoring and Notifications:**
    - Monitor account balances or transaction statuses.
    - Notify users of important events.

### **2. Enhance Security**

- **Use HTTPS:**
  - Ensure that your application runs over HTTPS to encrypt data in transit.

- **Implement Session Management:**
  - Use Spring Security to manage user sessions securely.

- **Apply CSRF Protection:**
  - Enable CSRF protection in your application.

### **3. Error and Exception Handling**

- Create a global exception handler using `@ControllerAdvice` to manage exceptions gracefully.

### **4. Update Documentation**

- Document your API endpoints.
- Update UML diagrams to reflect the new integrations.

---

## **Conclusion**

You've successfully integrated the Coinbase API into your Java Spring Boot application, allowing users to connect their Coinbase accounts. This integration sets the foundation for building the rest of your crypto automation platform.

---

**Remember:** Handling financial data and transactions comes with significant responsibility. Even in an MVP, prioritize security and data protection to build trust with your users.

---

If you have any questions or need further assistance with specific parts of the integration, feel free to ask!

