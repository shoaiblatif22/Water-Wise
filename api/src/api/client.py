import httpx


class BwqRestClient:
    def bwq_endpoint():
        try: 
            bwq_client = httpx.get('https://environment.data.gov.uk/doc/bathing-water.json?_pageSize=1000')
            bwq_description = "Endpoint found"
            bwq_status_code = bwq_client.status_code
        finally:
            if bwq_client.json() is None:
                bwq_description = "Endpoint not found"
                bwq_status_code = bwq_client.status_code
            
        return bwq_client, bwq_description, bwq_status_code
    