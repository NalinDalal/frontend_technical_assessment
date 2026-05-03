from fastapi import FastAPI, Form
from pydantic import BaseModel
from collections import defaultdict, deque

app = FastAPI()

class PipelineData(BaseModel):
    nodes: list
    edges: list

def is_dag(nodes, edges):
    if not edges:
        return True
    
    graph = defaultdict(list)
    in_degree = defaultdict(int)
    
    for node in nodes:
        node_id = node.get('id')
        if node_id:
            in_degree[node_id] = 0
    
    for edge in edges:
        source = edge.get('source')
        target = edge.get('target')
        if source and target:
            graph[source].append(target)
            in_degree[target] += 1
    
    queue = deque([node for node in in_degree if in_degree[node] == 0])
    count = 0
    
    while queue:
        node = queue.popleft()
        count += 1
        for neighbor in graph[node]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)
    
    return count == len(nodes)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: str = Form(...)):
    import json
    
    try:
        data = json.loads(pipeline)
    except json.JSONDecodeError:
        return {'num_nodes': 0, 'num_edges': 0, 'is_dag': False}
    
    nodes = data.get('nodes', [])
    edges = data.get('edges', [])
    
    num_nodes = len(nodes)
    num_edges = len(edges)
    is_dag_result = is_dag(nodes, edges)
    
    return {
        'num_nodes': num_nodes,
        'num_edges': num_edges,
        'is_dag': is_dag_result
    }