import importlib.util
import os
import sys
import tempfile
from typing import Any, Dict, List

try:
	import nbformat
	from nbconvert import PythonExporter
	from nbclient import execute
	execution_available = True
except Exception:
	execution_available = False


def _import_from_path(module_name: str, file_path: str):
	spec = importlib.util.spec_from_file_location(module_name, file_path)
	if spec is None or spec.loader is None:
		raise ImportError(f"Cannot load module from {file_path}")
	module = importlib.util.module_from_spec(spec)
	sys.modules[module_name] = module
	spec.loader.exec_module(module)
	return module


def load_notebook_scorer(nb_path: str):
	"""Load a scorer function from a Jupyter notebook if it defines `score_routes`.

	The notebook should define a callable:

	def score_routes(origin: dict, destination: dict, preference: str) -> List[dict]:
		...

	Returns function or None.
	"""
	if not execution_available:
		return None
	if not os.path.exists(nb_path):
		return None

	# Read notebook
	nb = nbformat.read(nb_path, as_version=4)

	# Execute notebook to ensure variables/functions are defined
	try:
		execute.execute(nb, timeout=120)
	except Exception:
		# Fallback: try to export without execution
		pass

	# Export to python code
	py_exporter = PythonExporter()
	(py_code, _resources) = py_exporter.from_notebook_node(nb)

	# Write to temp file and import
	with tempfile.TemporaryDirectory() as td:
		py_path = os.path.join(td, "model_nb_export.py")
		with open(py_path, "w", encoding="utf-8") as f:
			f.write(py_code)
		module = _import_from_path("model_nb_export", py_path)
		scorer = getattr(module, "score_routes", None)
		return scorer


def get_scorer():
	# Look for notebook in app/ml/model.ipynb
	current_dir = os.path.dirname(__file__)
	nb_path = os.path.join(current_dir, "model.ipynb")
	return load_notebook_scorer(nb_path)


