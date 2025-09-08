-userID: String
-name: String
-email: String
-phone: String
-wallets: List<Wallet>
-exchanges: List<Exchange>
––––––––––––––––––––––––––––––––––––
+addWallet(Wallet wallet): bool
+removeWallet(Wallet wallet): bool
+addExchange(Exchange exchange): bool
+removeExchange(Exchange exchange): bool
