//    @PostMapping("/create")  
//    public Transaction createTransaction(  
//            @AuthenticationPrincipal User user,  
//            @RequestParam String type,  
//            @RequestParam BigDecimal amount,  
//            @RequestParam BigDecimal priceThreshold) {  
//        Wallet wallet = user.getWallet();  
//  
////        System.out.println(type, amount, priceThreshold);  
//        return transactionService.createTransaction(type, wallet, amount, priceThreshold);  
//    }

  
//    @GetMapping("/all")package com.autochain.autochain_backend.controller;  
//  
//import com.autochain.autochain_backend.model.BuyTransaction;  
//import com.autochain.autochain_backend.model.Transaction;  
//import com.autochain.autochain_backend.model.User;  
//import com.autochain.autochain_backend.model.Wallet;  
//import com.autochain.autochain_backend.service.TransactionService;  
//import com.autochain.autochain_backend.service.UserService;  
//import com.autochain.autochain_backend.service.WalletService;  
//import jakarta.annotation.Resource;  
//import jakarta.servlet.http.HttpSession;  
//import org.springframework.beans.factory.annotation.Autowired;  
//import org.springframework.core.io.ByteArrayResource;  
//import org.springframework.http.HttpHeaders;  
//import org.springframework.http.MediaType;  
//import org.springframework.http.ResponseEntity;  
//import org.springframework.security.core.annotation.AuthenticationPrincipal;  
//import org.springframework.web.bind.annotation.*;  
//  
//import java.math.BigDecimal;  
//import java.time.LocalDateTime;  
//import java.util.List;  
//import java.util.stream.Collectors;  
//  
//  
  
    /// **  
// * Controller layer.  
// * This class handles all transaction related api requests, routes to UserService, TransactionService.  
// * Chain of responsibility pattern: a behavioral design pattern that lets you pass requests along a chain of handlers (controller, service, repository, model, db).  
// * Key Annotations:  
// * - @RestController: Indicates that this class is a controller for handling REST requests.  
// * - @RequestMapping("/api/transactions"): Maps transaction-related endpoints.  
// **/  
//@RestController  
//@RequestMapping("/api/transactions")  
//public class TransactionController {  
//  
//    @Autowired  
//    private TransactionService transactionService;  
//  
//    @Autowired  
//    private WalletService walletService;  
//  
//    @Autowired  
//    private UserService userService;  
//  
////    @PostMapping("/create")  
////    public Transaction createTransaction(  
////            @AuthenticationPrincipal User user,  
////            @RequestParam String type,  
////            @RequestParam BigDecimal amount,  
////            @RequestParam BigDecimal priceThreshold) {  
////        Wallet wallet = user.getWallet();  
////  
//////        System.out.println(type, amount, priceThreshold);  
////        return transactionService.createTransaction(type, wallet, amount, priceThreshold);  
////    }  
//  
//    // controller/TransactionController.java  
//    @PostMapping("/create")  
//    public Transaction createTransaction(  
//            @RequestBody TransactionRequestDTO transactionRequest, HttpSession session) {  
//        Long userId = (Long) session.getAttribute("userId");  
//        User user = userService.getUser(userId);  
//        Wallet wallet = user.getWallet();  
//        return transactionService.createTransaction(  
//                transactionRequest.getType(),  
//                wallet,  
//                transactionRequest.getAmount(),  
//                transactionRequest.getPriceThreshold());  
//    }  
//  
//  
////    @GetMapping("/all")  
////    public ResponseEntity<List<Transaction>> getAllTransactions(@AuthenticationPrincipal User user) {  
////        Wallet wallet = user.getWallet();  
////        List<Transaction> transactions = transactionService.getTransactionsByWallet(wallet);  
////        return ResponseEntity.ok(transactions);  
////    }  
//  
//    // controller/TransactionController.java  
//    @GetMapping("/history")  
//    public ResponseEntity<List<TransactionDTO>> getTransactionHistory(HttpSession session) {  
//        Long userId = (Long) session.getAttribute("userId");  
//        User user = userService.getUser(userId);  
//        Wallet wallet = user.getWallet();  
//        List<Transaction> transactions = transactionService.getExecutedTransactionsByWallet(wallet);  
//        List<TransactionDTO> transactionDTOs = convertToDTOs(transactions);  
//        return ResponseEntity.ok(transactionDTOs);  
//    }  
//  
//  
//    //    @GetMapping("/pending")  
////    public ResponseEntity<List<Transaction>> getPendingTransactions(@AuthenticationPrincipal User user) {  
////        Wallet wallet = user.getWallet();  
////        List<Transaction> transactions = transactionService.getPendingTransactionsByWallet(wallet);  
////        return ResponseEntity.ok(transactions);  
////    }  
//// controller/TransactionController.java  
//    @GetMapping("/pending")  
//    public ResponseEntity<List<TransactionDTO>> getPendingTransactions(HttpSession session) {  
//        Long userId = (Long) session.getAttribute("userId");  
//        User user = userService.getUser(userId);  
//        Wallet wallet = user.getWallet();  
//        List<Transaction> transactions = transactionService.getPendingTransactionsByWallet(wallet);  
//        List<TransactionDTO> transactionDTOs = convertToDTOs(transactions);  
//        return ResponseEntity.ok(transactionDTOs);  
//    }  
//  
//  
//    @GetMapping("/executed")  
//    public ResponseEntity<List<Transaction>> getExecutedTransactions(HttpSession session) {  
//        Long userId = (Long) session.getAttribute("userId");  
//        User user = userService.getUser(userId);  
//        Wallet wallet = user.getWallet();  
//        List<Transaction> transactions = transactionService.getExecutedTransactionsByWallet(wallet);  
//        return ResponseEntity.ok(transactions);  
//    }  
//  
//    // controller/TransactionController.java  
//    private List<TransactionDTO> convertToDTOs(List<Transaction> transactions) {  
//        return transactions.stream()  
//                .map(tx -> {  
//                    TransactionDTO dto = new TransactionDTO();  
//                    dto.setId(tx.getId());  
//                    dto.setType(tx instanceof BuyTransaction ? "BUY" : "SELL");  
//                    dto.setAmount(tx.getAmount());  
//                    dto.setPriceThreshold(tx.getPriceThreshold());  
//                    dto.setCreatedAt(tx.getCreatedAt());  
//                    dto.setExecuted(tx.isExecuted());  
//                    return dto;  
//                })  
//                .collect(Collectors.toList());  
//    }  
//  
//    /**  
//     * This class is a data transfer object to ensure a smooth transition of data for post requests  
//     * */  
//    public static class TransactionRequestDTO {  
//        private String type;  
//        private BigDecimal amount;  
//        private BigDecimal priceThreshold;  
//  
//        // Getters and Setters  
//        public String getType() {  
//            return type;  
//        }  
//        public void setType(String type) {  
//            this.type = type;  
//        }  
//  
//        public BigDecimal getAmount() {  
//            return amount;  
//        }  
//        public void setAmount(BigDecimal amount) {  
//            this.amount = amount;  
//        }  
//  
//        public BigDecimal getPriceThreshold() {  
//            return priceThreshold;  
//        }  
//        public void setPriceThreshold(BigDecimal priceThreshold) {  
//            this.priceThreshold = priceThreshold;  
//        }  
//    }  
//  
//    /**  
//     * This class is a data transfer object to ensure a smooth transition of data for get requests  
//     * */  
//    public static class TransactionDTO {  
//        private Long id;  
//        private String type;  
//        private BigDecimal amount;  
//        private BigDecimal priceThreshold;  
//        private LocalDateTime createdAt;  
//        private boolean executed;  
//  
//        public void setAmount(BigDecimal amount) {  
//            this.amount = amount;  
//        }  
//  
//        public Long getId() {  
//            return id;  
//        }  
//  
//        public void setId(Long id) {  
//            this.id = id;  
//        }  
//  
//        public String getType() {  
//            return type;  
//        }  
//  
//        public void setType(String type) {  
//            this.type = type;  
//        }  
//  
//        public BigDecimal getAmount() {  
//            return amount;  
//        }  
//  
//        public BigDecimal getPriceThreshold() {  
//            return priceThreshold;  
//        }  
//  
//        public void setPriceThreshold(BigDecimal priceThreshold) {  
//            this.priceThreshold = priceThreshold;  
//        }  
//  
//        public LocalDateTime getCreatedAt() {  
//            return createdAt;  
//        }  
//  
//        public boolean isExecuted() {  
//            return executed;  
//        }  
//  
//        public void setExecuted(boolean executed) {  
//            this.executed = executed;  
//        }  
//  
//        public void setCreatedAt(LocalDateTime createdAt) {  
//            this.createdAt = createdAt;  
//        }  
//    }  
//}  
//    public ResponseEntity<List<Transaction>> getAllTransactions(@AuthenticationPrincipal User user) {  
//        Wallet wallet = user.getWallet();  
//        List<Transaction> transactions = transactionService.getTransactionsByWallet(wallet);  
//        return ResponseEntity.ok(transactions);  
//    }

    //    @GetMapping("/pending")  
//    public ResponseEntity<List<Transaction>> getPendingTransactions(@AuthenticationPrincipal User user) {  
//        Wallet wallet = user.getWallet();  
//        List<Transaction> transactions = transactionService.getPendingTransactionsByWallet(wallet);  
//        return ResponseEntity.ok(transactions);  
//    }  
// controller/TransactionController.java