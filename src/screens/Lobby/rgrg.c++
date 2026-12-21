#include <iostream>
using namespace std;

int main() {
    int n, score;
    cin >> n;

    int current = 0;
    int maxLength = 0;
    int start = 0;

    for (int i = 1; i <= n; i++) {
        cin >> score;

        if (score >= 60) {
            current++;

            if (current > maxLength) {
                maxLength = current;
                start = i - current + 1;
            }
        } else {
            current = 0;
        }
    }

    cout << maxLength << " " << start;

    return 0;
}