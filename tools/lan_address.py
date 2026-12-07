#!/usr/bin/env python3
"""This computer's address in the local network (Wi-Fi), e.g.
192.168.0.23 – the address tablets in the same network use.

Used by serve.py and proxy.py. Works the same on Windows, macOS and
Linux. Nothing is sent: opening a UDP socket only asks the computer
which network card it would use for that (made-up) address.
"""

import socket


def lan_address():
    """The local network address, or "" if there is no network."""
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as probe:
            probe.connect(("10.255.255.255", 1))
            address = probe.getsockname()[0]
    except OSError:
        return ""
    # 127.x means: no network, only this computer.
    return "" if address.startswith("127.") else address
