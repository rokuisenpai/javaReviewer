package model;
public class Record {
    private int balance=10; public void deposit(int n){if(n>0) balance+=n;} public int total(){return balance;}
}
