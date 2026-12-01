
import socket
import platform

def main():
    device_name = socket.gethostname()
    windows_version = platform.system()

    print("=" * 40)
    print("SYSTEM BREACH - DEVICE INFORMATION")
    print("=" * 40)
    print(f"Device name: {device_name}")
    print(f"Operating system: {windows_version}")
    print("=" * 40)

    input("Press Enter to close...")

if __name__ == "__main__":
    main()