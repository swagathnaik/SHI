import zipfile, json
import io

def parse_ufdr(contents):
    # Assume UFDR is a zip containing JSONs per app/data type
    ufdr_entries = []
    with zipfile.ZipFile(io.BytesIO(contents)) as z:
        for fname in z.namelist():
            if fname.endswith(".json"):
                with z.open(fname) as f:
                    data = json.load(f)
                    ufdr_entries.extend(data)
    return ufdr_entries
