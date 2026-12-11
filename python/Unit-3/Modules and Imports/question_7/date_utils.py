import datetime


def get_current_date():
    return datetime.date.today()


def get_current_year():
    return datetime.date.today().year


def get_current_time():
    return datetime.datetime.now().strftime("%H:%M:%S")
