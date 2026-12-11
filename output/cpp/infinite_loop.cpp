#include <chrono>
#include <csignal>
#include <cstdio>
#include <thread>

namespace {
volatile std::sig_atomic_t stop_requested = 0;

void handle_interrupt(int) {
    stop_requested = 1;
}
}

int main() {
    std::signal(SIGINT, handle_interrupt);
    std::puts("Loop is running. Press Ctrl+C to stop.");

    unsigned long long count = 0;
    while (!stop_requested) {
        std::this_thread::sleep_for(std::chrono::milliseconds(100));
        ++count;
        if (count % 10 == 0) {
            std::printf("Still running: %llu seconds\n", count / 10);
            std::fflush(stdout);
        }
    }

    std::puts("Stopped safely.");
    return 0;
}
