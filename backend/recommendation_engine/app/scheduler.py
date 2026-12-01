from typing import Callable


def schedule_daily_ingest(cron: str, job: Callable[[], None]) -> None:
    raise NotImplementedError


def schedule_email_updates(cron: str, job: Callable[[], None]) -> None:
    raise NotImplementedError
