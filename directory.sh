#!/bin/bash
mkdir -p /home/server/log
touch /home/server/log/service{1..10}.log
mkdir -p /home/backup/server_log
mv /home/server/log/. /home/backup/server_log
