import csv
import json
from datetime import datetime
import requests

def fetchCSV():
    targetURL = "https://www8.cao.go.jp/chosei/shukujitsu/syukujitsu.csv"
    res = requests.get(targetURL)
    if res.status_code == 200:
        with open('shukujitsu.csv', 'wb') as file:
            for chunk in res.iter_content(100000):
                file.write(chunk)

def createjson():
    # encodingは内閣府の仕様に合わせてcp932(Shift-JIS)でOK
    with open("shukujitsu.csv", "r", encoding="cp932") as csv_file:
        f = csv.reader(csv_file, delimiter=",", doublequote=True, lineterminator="\r\n", skipinitialspace=True)
        header = next(f)
        data_list = []
        nowYear = datetime.strftime(datetime.now(), "%Y")
        print(nowYear)
        for row in f:
            if not row or len(row) < 2: continue # 空行対策
            try:
                year, month, day = row[0].split("/")
                if year < nowYear: continue
                input_string = {"year": int(year), "month": int(month), "day": int(day), "holidayname": row[1]}
                data_list.append(input_string)
            except ValueError:
                continue # ヘッダーの再読込や不正な行をスキップ
                
    with open("source/shukujitsu.json", "w", encoding="utf-8") as f:
        json.dump(data_list, f, indent=4, ensure_ascii=False)

if __name__ == "__main__":
    fetchCSV()
    createjson()