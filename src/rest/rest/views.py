from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
import json, logging, os
from pymongo import MongoClient
from datetime import datetime

mongo_uri = 'mongodb://' + os.environ["MONGO_HOST"] + ':' + os.environ["MONGO_PORT"]
db = MongoClient(mongo_uri)['test_db']

class TodoListView(APIView):

    def get(self, request):
        try:
            todos = list(db.todos.find())
            for todo in todos:
                todo['_id'] = str(todo['_id'])

            return Response({
                'success': True,
                'data': todos
            }, status=status.HTTP_200_OK)

        except Exception as e:
            logging.error(f"Error fetching todos: {str(e)}")
            return Response({
                'success': False,
                'error': 'Failed to fetch todos'
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    def post(self, request):
        try:
            data = json.loads(request.body)
            description = data.get('description', '').strip()

            if not description:
                return Response({
                    'success': False,
                    'error': 'Description is required'
                }, status=status.HTTP_400_BAD_REQUEST)

            todo_doc = {
                'description': description,
                'completed': False,
                'created_at': datetime.now()
            }

            result = db.todos.insert_one(todo_doc)
            todo_doc['_id'] = str(result.inserted_id)
            todo_doc['created_at'] = str(todo_doc['created_at'])

            return Response({
                'success': True,
                'data': todo_doc,
                'message': 'TODO created successfully'
            }, status=status.HTTP_201_CREATED)

        except json.JSONDecodeError:
            return Response({
                'success': False,
                'error': 'Invalid JSON data'
            }, status=status.HTTP_400_BAD_REQUEST)

        except Exception as e:
            logging.error(f"Error creating todo: {str(e)}")
            return Response({
                'success': False,
                'error': 'Failed to create todo'
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

