#include <iostream>
using namespace std;

void pattern9(int n){
    for(int i = 1;i<=n;i++){
        for(int j = i;j<=n;j++){
            cout << " ";
        }
        for(int j = 1;j<=2*i-1;j++){
            cout << "*";
        }
        for(int j = i;j<=n;j++){
            cout << " ";
        }
        cout << endl;
    }
    for(int i = 1;i<=n;i++){
        for(int j = 1;j<=i;j++){
            cout << " ";
        }
        for(int j = i;j<=2*n-i;j++){
            cout << "*";
        }
          for(int j = 1;j<i;j++){
            cout << " ";
        }
        cout << endl;

    }
}
void pattern10(int n){
    for(int i = 1;i<=2*n-1;i++){
        int stars;
        stars = i;
        if(i >n){
            stars = 2*n-i;
        }
        for(int j = 1;j<=stars;j++){
            cout << "*";
        }
        cout << endl;
    }
}
void pattern11(int n ){
    for (int i = 1;i<=n;i++){
        int num;
        num = 1;
        if(i % 2 == 0){
                num = 1;
            }
            else{
                num = 0;
            }
        for(int j = 1;j<=i;j++){
            cout << num;
            num = 1-num;
        }
        cout << endl;
    } 

}
void pattern12(int n ){
    for(int i = 1;i<=n ;i++){
        for(int j = 1;j<=i;j++){
            cout << j;
        }
        for(int j = 1;j<=2*n-2*i;j++){
            cout << " ";
        }
        for(int j =i;j>=1;j--){
            cout << j;
        }
        cout << endl;
    }
}
void pattern13(int n ){
    for(int i = 1;i<=n;i++){
        char ch;
        ch = 'A';
        for(int j=1;j<=i;j++){
            cout << char(ch);
                ch = ch+1;
                
        }
        cout << endl;
    }
}
void pattern14(int n ){
    for(int i = 1;i<=n;i++){
        char ch = 'A';
        for(int j = 1;j<=n-i+1;j++){
            cout << ch;
            ch = ch+1;
        }
        cout << endl;
    }
}
void pattern15(int n){

    for(int i = 0;i<=n;i++){
       
        for(char ch = 'A';ch<='A'+i;ch++){
            cout << ch;
        }
        for(int j = 0;j<=n+2-2*i;j++){
            cout << " ";
        }
        for(char ch = 'A'+i;ch>='A';ch--){
            cout << ch;
        }

        cout << endl;
    }
}
void pattern16(int n ){
    for(int i = 0;i<=n;i++){
        for(int j = i;j<n;j++){
            cout << " ";
        }
        for(char ch = 'A';ch<='A'+i;ch++){
            cout << ch;
        }
        for(char ch = 'A'+i-1;ch>='A';ch--){
            cout << ch;
        }
        cout << endl;
    }

}
void pattern17(int n ){
    for(int i = 0;i<=n;i++){
        for(char j = 'A'+n-i;j<='A'+n;j++){
            cout << j;
        }
        cout << endl;
    }
}
void pattern18(int n){
    for(int i = 0;i<=n;i++){

        for(int j = i;j<n;j++){
            cout << "*";
        }
        for(int j = 1;j<=2*i;j++){
            cout << " ";
        }
        for(int j = i;j<n;j++){
            cout << "*";
        }
        cout << endl;
    }
    for(int i =0;i<n;i++){
    for(int j = 0;j<=i;j++){
            cout << "*";
        }
        for(int j = 1;j<=2*n-2-2*i;j++){
            cout << " ";
        }
        for(int j = 0;j<=i;j++){
            cout << "*";
        }
        cout << endl;
    }
}
void pattern19(int n) {
    for (int i = 0; i < 2 * n; i++) {
        int stars, spaces;
        if (i < n) {
            // Top half: stars decrease, spaces increase
            stars = n - i;
            spaces = 2 * i;
        } else {
            // Bottom half: stars increase, spaces decrease
            stars = i - n + 1;
            spaces = 2 * (2 * n - i - 1);
        }
        // Left stars
        for (int j = 0; j < stars; j++) {
            cout << "*";
        }
        // Middle spaces
        for (int j = 0; j < spaces; j++) {
            cout << " ";
        }
        // Right stars
        for (int j = 0; j < stars; j++) {
            cout << "*";
        }
        cout << endl;
    }
}
void pattern20(int n){
    for(int i = 1;i<=n;i++){
        for(int j = 1;j<=n;j++){
            if(i==1 || i== n){
                cout << "*";
            }
            else{
                for(int k = 1;k<=1;k++){
                    if(j==1 || j==n){
                        cout << "*";
                    }
                    else{
                        cout << " ";
                    }
                
                }
            }
        
        }
        cout << endl;
    }
}
void pattern21(int n){
    for(int i = 0;i<n;i++){
        for(int j = 0;j<=i;j++){
            int temp = n;
            cout << temp;
            temp = temp-1;
        }
        cout << endl;
    }
}
void count(int n){
    int cnt = 0;
    while (n>0){
        cnt = cnt+1;
        n = n/10;
    }
    cout << cnt;
}
int largest_digit(int n){
    int l[];
    int i = 0;
    while(n>0){
        n =n%10;
        l[i]=n;
        n=n/10;
        i=i+1;
    }
    
}

int main() {
    int n;
    cin >> n >> "\n" ;
    count(n);
    
}