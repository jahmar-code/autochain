// TODO this stuff is all new until next TODO  
@GetMapping("/transactions/{accountId}")  
public ResponseEntity<?> getTransactions(@PathVariable String accountId, Authentication authentication) {  
    // Check authentication and retrieve user  
    User user = getUserFromAuthentication(authentication);  
    if (user == null) {  
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not authenticated");  
    }  
  
    // Get access token  
    String accessToken = getAccessToken(user);  
  
    // Make API call to Coinbase  
    try {  
        String url = String.format("https://api.coinbase.com/v2/accounts/%s/transactions", accountId);  
        RestTemplate restTemplate = new RestTemplate();  
        HttpHeaders headers = new HttpHeaders();  
        headers.setBearerAuth(accessToken);  
        headers.setAccept(Collections.singletonList(MediaType.APPLICATION_JSON));  
        HttpEntity<?> entity = new HttpEntity<>(headers);  
  
        ResponseEntity<Map> response = restTemplate.exchange(  
                url,  
                HttpMethod.GET,  
                entity,  
                Map.class  
        );  
  
        return ResponseEntity.ok(response.getBody());  
    } catch (Exception e) {  
        e.printStackTrace();  
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error retrieving transactions");  
    }  
}  
  
private User getUserFromAuthentication(Authentication authentication) {  
    if (authentication == null || !authentication.isAuthenticated()) {  
        return null;  
    }  
  
    String username = null;  
    User user = null;  
  
    if (authentication instanceof UsernamePasswordAuthenticationToken) {  
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();  
        username = userDetails.getUsername();  
        user = userRepository.findByUsername(username);  
    } else if (authentication instanceof OAuth2AuthenticationToken) {  
        OAuth2AuthenticationToken oauth2Token = (OAuth2AuthenticationToken) authentication;  
        OAuth2User oauth2User = oauth2Token.getPrincipal();  
        String oauth2UserId = oauth2User.getName();  
        user = userRepository.findByUsername(oauth2UserId);  
    }  
  
    return user;  
}  
  
private String getAccessToken(User user) {  
    String accessToken = user.getCoinbaseAccessToken();  
    if (accessToken == null) {  
        throw new IllegalStateException("Coinbase access token not available");  
    }  
    return accessToken;  
}  
  
public static class SendRequest {  
    private String accountId;  
    private String toAddress;  
    private String amount;  
    private String currency;  
  
    // Getters and setters  
}  
  
@GetMapping("/exchange-rates")  
public ResponseEntity<?> getExchangeRates(@RequestParam(required = false) String currency) {  
    try {  
        String url = "https://api.coinbase.com/v2/exchange-rates";  
        if (currency != null) {  
            url += "?currency=" + currency;  
        }  
  
        RestTemplate restTemplate = new RestTemplate();  
        ResponseEntity<Map> response = restTemplate.getForEntity(url, Map.class);  
  
        return ResponseEntity.ok(response.getBody());  
    } catch (Exception e) {  
        e.printStackTrace();  
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error retrieving exchange rates");  
    }  
}  
  
@PostMapping("/accounts/{accountId}/addresses")  
public ResponseEntity<?> createAddress(@PathVariable String accountId, @RequestBody Map<String, String> requestBody, Authentication authentication) {  
    // Check authentication and retrieve user  
    User user = getUserFromAuthentication(authentication);  
    if (user == null) {  
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not authenticated");  
    }  
  
    // Get access token  
    String accessToken = getAccessToken(user);  
  
    // Make API call to Coinbase  
    try {  
        String url = String.format("https://api.coinbase.com/v2/accounts/%s/addresses", accountId);  
        RestTemplate restTemplate = new RestTemplate();  
        HttpHeaders headers = new HttpHeaders();  
        headers.setBearerAuth(accessToken);  
        headers.setAccept(Collections.singletonList(MediaType.APPLICATION_JSON));  
        headers.setContentType(MediaType.APPLICATION_JSON);  
  
        HttpEntity<Map<String, String>> entity = new HttpEntity<>(requestBody, headers);  
  
        ResponseEntity<Map> response = restTemplate.exchange(  
                url,  
                HttpMethod.POST,  
                entity,  
                Map.class  
        );  
  
        return ResponseEntity.ok(response.getBody());  
    } catch (Exception e) {  
        e.printStackTrace();  
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error creating address");  
    }  
}  
  
  
// TODO until here