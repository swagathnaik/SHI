def get_notifications(alerts):
    # Example: Return high-priority fake/tampered media alerts and audit events
    return [alert for alert in alerts if alert['priority'] == 'high']
